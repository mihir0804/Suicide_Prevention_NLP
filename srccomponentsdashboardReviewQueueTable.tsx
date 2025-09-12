import React from 'react';
import { Button } from '@/components/ui/button';
import { QueueItem } from '@/types';

interface Props {
  queue: QueueItem[];
  loading: boolean;
  onOpen: (id: string) => void;
  onApprove: (id: string) => void;
}

export function ReviewQueueTable({ queue, loading, onOpen, onApprove }: Props) {
  if (loading) {
    return (
      <div className="animate-pulse space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-slate-200 rounded" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {queue.map((q) => (
        <div key={q.queue_id} className="p-3 rounded border hover:shadow-sm flex justify-between items-start">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-1">
              <div className={`px-2 py-1 rounded text-white text-xs ${q.label === 'HIGH' ? 'bg-red-600' : q.label === 'MEDIUM' ? 'bg-yellow-600' : 'bg-green-600'}`}>
                {q.label}
              </div>
              <div className="text-sm font-medium">{q.score.toFixed(2)}</div>
              <div className="text-xs text-slate-500">{q.created_at}</div>
            </div>
            <div className="text-sm text-slate-700">
              {q.scrubbed_text.slice(0, 220)}
              {q.scrubbed_text.length > 220 ? '…' : ''}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Button size="sm" onClick={() => onOpen(q.queue_id)}>Open</Button>
            <Button variant="ghost" size="sm" onClick={() => onApprove(q.queue_id)}>Approve</Button>
          </div>
        </div>
      ))}
    </div>
  );
}