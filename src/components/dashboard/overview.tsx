'use client';
import { focusSessions } from '@/data/demo';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function OverviewChart() {
  return (
    <div className="h-64 rounded-xl border border-white/10 bg-white/5 p-4">
      <h3 className="mb-4 font-semibold">Session Analytics</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={focusSessions}>
          <XAxis dataKey="date" stroke="#a1a1aa" />
          <YAxis stroke="#a1a1aa" />
          <Tooltip />
          <Bar dataKey="minutes" fill="#06b6d4" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
