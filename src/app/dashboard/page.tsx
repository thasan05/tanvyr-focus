import { AppShell } from '@/components/layout/app-shell';
import { OverviewChart } from '@/components/dashboard/overview';

export default function DashboardPage() {
  return <AppShell><div className="space-y-4"><h2 className="text-2xl font-semibold">AI Dashboard</h2><div className="grid gap-4 md:grid-cols-3"><div className="rounded-xl border border-white/10 bg-white/5 p-4">AI Assistant Panel</div><div className="rounded-xl border border-white/10 bg-white/5 p-4">Smart Daily Summary</div><div className="rounded-xl border border-white/10 bg-white/5 p-4">Natural Language Command Bar</div></div><OverviewChart /></div></AppShell>;
}
