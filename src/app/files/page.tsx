import { AppShell } from '@/components/layout/app-shell';
import { deviceActivity } from '@/data/demo';

export default function FilesPage() {
  return <AppShell><div className="space-y-4"><h2 className="text-2xl font-semibold">File & Device System</h2><div className="rounded-xl border border-white/10 bg-white/5 p-4">LAN-style sharing, drag/drop uploads, file previews</div><div className="rounded-xl border border-white/10 bg-white/5 p-4"><h3 className="mb-2 font-medium">Device Activity</h3>{deviceActivity.map((d)=><p key={d.id} className="text-sm text-zinc-300">{d.device}: {d.action} • {d.time}</p>)}</div></div></AppShell>;
}
