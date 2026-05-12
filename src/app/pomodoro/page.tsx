import { AppShell } from '@/components/layout/app-shell';

export default function PomodoroPage() {
  return <AppShell><div className="space-y-4"><h2 className="text-2xl font-semibold">Advanced Pomodoro</h2><div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-white/10 bg-white/5 p-4">Focus Timer + Auto Break</div><div className="rounded-xl border border-white/10 bg-white/5 p-4">Heatmap + Streaks + Ambient Sounds</div></div></div></AppShell>;
}
