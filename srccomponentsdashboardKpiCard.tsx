import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import React from 'react';

interface Props {
  title: string;
  value: string | number;
  description: string;
  loading?: boolean;
}

export function KpiCard({ title, value, description, loading }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{loading ? '—' : value}</div>
        <div className="text-sm text-slate-500">{description}</div>
      </CardContent>
    </Card>
  );
}