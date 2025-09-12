import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FairnessData } from '@/types';

interface Props {
  data: FairnessData[];
}

export function FairnessWidget({ data }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fairness (disparity)</CardTitle>
      </CardHeader>
      <CardContent style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="language" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="disparity" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
        <div className="text-xs text-slate-500 mt-2">
          Threshold: <span className="font-semibold">0.1</span> (green <= 0.1)
        </div>
      </CardContent>
    </Card>
  );
}