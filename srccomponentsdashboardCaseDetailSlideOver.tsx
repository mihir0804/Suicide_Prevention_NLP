import React from 'react';
import { Dialog, DialogContent, DialogHeader } from '@/components/ui/dialog';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CaseDetail } from '@/types';

interface Props {
  open: boolean;
  onClose: () => void;
  caseDetail: CaseDetail | null;
  onAction: (action: 'ESCALATE' | 'APPROVE' | 'ASSIGN', id: string) => void;
}

export function CaseDetailSlideOver({ open, onClose, caseDetail, onAction }: Props) {
  if (!caseDetail) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <h3 className="text-lg font-semibold">Case {caseDetail.queue_id}</h3>
        </DialogHeader>
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-8">
            <Card>
              <CardHeader>
                <CardTitle>Scrubbed Text</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none break-words">
                  {caseDetail.scrubbed_text.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Explanation (SHAP token heatmap)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {caseDetail.explanation?.reasons?.map((r, i) => (
                    <div
                      key={i}
                      style={{
                        background: `rgba(${r.weight > 0 ? '56, 180, 80' : '180, 56, 56'}, ${Math.abs(r.weight) * 0.6})`,
                        padding: '6px 8px',
                        borderRadius: 6,
                      }}
                      className="text-sm"
                    >
                      {r.token}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="col-span-4 space-y-3">
            <Card>
              <CardHeader>
                <CardTitle>Model & Metadata</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm"><strong>Model:</strong> {caseDetail.model_version}</div>
                <div className="text-sm"><strong>Score:</strong> {caseDetail.score}</div>
                <div className="text-sm"><strong>Confidence:</strong> {caseDetail.confidence}</div>
                <div className="text-sm"><strong>Language:</strong> {caseDetail.language}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reviewer Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button onClick={() => onAction('ESCALATE', caseDetail.queue_id)} variant="destructive">
                  Escalate
                </Button>
                <Button onClick={() => onAction('APPROVE', caseDetail.queue_id)}>Approve</Button>
                <Button onClick={() => onAction('ASSIGN', caseDetail.queue_id)} variant="ghost">
                  Assign
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}