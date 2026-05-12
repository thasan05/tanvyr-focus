import { AppShell } from '@/components/layout/app-shell';

export default function SettingsPage() {
  return <AppShell><div className="space-y-4"><h2 className="text-2xl font-semibold">Settings</h2><div className="rounded-xl border border-white/10 bg-white/5 p-4">Profile, OAuth, cloud sync controls.</div></div></AppShell>;
}
