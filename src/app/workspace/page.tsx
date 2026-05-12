import { AppShell } from '@/components/layout/app-shell';
import { assignments } from '@/data/demo';

export default function WorkspacePage() {
  return <AppShell><div className="space-y-4"><h2 className="text-2xl font-semibold">Student Workspace</h2><div className="rounded-xl border border-white/10 bg-white/5 p-4"><h3 className="mb-3 font-medium">Assignment Tracker</h3><ul className="space-y-2">{assignments.map((a)=><li key={a.id} className="flex justify-between text-sm"><span>{a.title}</span><span>{a.status}</span></li>)}</ul></div></div></AppShell>;
}
