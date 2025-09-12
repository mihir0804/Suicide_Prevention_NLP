import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TimeSeriesPoint } from '@/types';

interface Props {
  data: TimeSeriesPoint[];
}

export function RiskChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ff6b6b" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#ff6b6b" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorLow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="high" stackId="1" stroke="#ff6b6b" fillOpacity={1} fill="url(#colorHigh)" />
        <Area type="monotone" dataKey="medium" stackId="1" stroke="#f59e0b" fillOpacity={1} fill="rgba(245,158,11,0.12)" />
        <Area type="monotone" dataKey="low" stackId="1" stroke="#34d399" fillOpacity={1} fill="url(#colorLow)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}