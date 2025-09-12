import React, { useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { KpiCard } from '@/components/dashboard/KpiCard';
import { RiskChart } from '@/components/dashboard/RiskChart';
import { ReviewQueueTable } from '@/components/dashboard/ReviewQueueTable';
import { FairnessWidget } from '@/components/dashboard/FairnessWidget';
import { AuditLogWidget } from '@/components/dashboard/AuditLogWidget';
import { QuickActionsWidget } from '@/components/dashboard/QuickActionsWidget';
import { CaseDetailSlideOver } from '@/components/dashboard/CaseDetailSlideOver';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { QueueItem, KpiData, TimeSeriesPoint, FairnessData, CaseDetail } from '@/types';

export default function DashboardPage() {
  const [query, setQuery] = useState('');
  const [selectedCase, setSelectedCase] = useState<CaseDetail | null>(null);

  const { data: kpis, loading: kpiLoading } = useApi<KpiData>('/kpis');
  const { data: timeseries } = useApi<TimeSeriesPoint[]>('/timeseries');
  const { data: queue } = useApi<QueueItem[]>('/review_queue?limit=50');
  const { data: fairness } = useApi<FairnessData[]>('/fairness');

  const filteredQueue = queue?.filter(
    (item) =>
      item.scrubbed_text.toLowerCase().includes(query.toLowerCase()) ||
      item.label.toLowerCase().includes(query.toLowerCase())
  );

  const openCase = async (queueId: string) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/case/${queueId}`);
    const detail = await res.json();
    setSelectedCase(detail);
  };

  const actionOnCase = async (action: 'APPROVE' | 'ESCALATE' | 'ASSIGN', queueId: string) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/review_actions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ queue_id: queueId, decision: action }),
    });
    setSelectedCase(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900">
      <div className="max-w-7xl mx-auto p-6">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-gradient-to-r from-indigo-500 to-teal-400 p-2">
              <Avatar>
                <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center font-bold text-indigo-600">
                  S
                </div>
              </Avatar>
            </div>
            <div>
              <h1 className="text-2xl font-semibold">Suvidha Review Dashboard</h1>
              <p className="text-sm text-slate-500">Real-time suicide ideation review — high recall, human-reviewed</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Input placeholder="Search queue or text..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <Button variant="secondary">Filters</Button>
          </div>
        </header>

        <main className="grid grid-cols-12 gap-6">
          <section className="col-span-8">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <KpiCard
                title="Open Cases"
                value={kpis?.open_cases ?? 0}
                description="Open high/critical cases"
                loading={kpiLoading}
              />
              <KpiCard
                title="High / Critical"
                value={kpis?.high_critical ?? 0}
                description="Requires urgent review"
                loading={kpiLoading}
              />
              <KpiCard
                title="Avg Review Time"
                value={`${kpis?.avg_review_minutes ?? '—'}m`}
                description="Mean time to human decision"
                loading={kpiLoading}
              />
            </div>

            <Card className="mb-4">
              <CardHeader>
                <CardTitle>Risk Timeline</CardTitle>
              </CardHeader>
              <CardContent style={{ height: 320 }}>
                {timeseries && <RiskChart data={timeseries} />}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Review Queue</CardTitle>
              </CardHeader>
              <CardContent>
                <ReviewQueueTable
                  queue={filteredQueue || []}
                  loading={!queue}
                  onOpen={openCase}
                  onApprove={(id) => actionOnCase('APPROVE', id)}
                />
              </CardContent>
            </Card>
          </section>

          <aside className="col-span-4 space-y-4">
            <FairnessWidget data={fairness || []} />
            <AuditLogWidget logs={kpis?.recent_audits || []} />
            <QuickActionsWidget />
          </aside>
        </main>

        <CaseDetailSlideOver
          open={!!selectedCase}
          onClose={() => setSelectedCase(null)}
          caseDetail={selectedCase}
          onAction={actionOnCase}
        />
      </div>
    </div>
  );
}