import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { AuditLog } from '@/types';

interface Props {
  logs: AuditLog[];
}

export function AuditLogWidget({ logs }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Audit Log</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {logs.map((log) => (
            <li key={log.audit_id} className="text-sm text-slate-700">
              {log.event} <span className="text-xs text-slate-400">{log.created_at}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}