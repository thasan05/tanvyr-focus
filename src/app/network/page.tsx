import { AppShell } from '@/components/layout/app-shell';

export default function NetworkPage() {
  return <AppShell><div className="space-y-4"><h2 className="text-2xl font-semibold">Network Toolkit</h2><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{['IPv4 Subnet Calculator','IPv6 Calculator','CIDR Visualizer','Ping/Traceroute Simulator','CCNA Practice Quiz','Topology Visualizer'].map((tool)=><div key={tool} className="rounded-xl border border-white/10 bg-white/5 p-4">{tool}</div>)}</div></div></AppShell>;
}
