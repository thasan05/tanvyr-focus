import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black p-6 text-zinc-100">
      <div className="max-w-2xl rounded-2xl border border-cyan-400/20 bg-white/5 p-8 backdrop-blur-xl">
        <h1 className="text-4xl font-bold text-cyan-300">Tanvyr Nexus</h1>
        <p className="mt-4 text-zinc-300">AI-powered network and productivity platform for students and professionals.</p>
        <Link className="mt-6 inline-block rounded-lg bg-cyan-500 px-4 py-2 font-medium text-black" href="/dashboard">Enter Platform</Link>
      </div>
    </main>
  );
}
