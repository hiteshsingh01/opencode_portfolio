import { profile } from '@/lib/data';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(35,128,251,0.15),transparent_60%)]" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6 py-32 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70">
          <span className="size-2 rounded-full bg-emerald-400" />
          DevOps Engineer — Jaipur, India
        </div>

        <h1 className="mt-8 text-6xl font-semibold tracking-tight text-white sm:text-7xl lg:text-8xl">
          <span>Automate the path</span>
          <span className="block bg-gradient-to-r from-[#60a5fa] to-[#a78bfa] bg-clip-text text-transparent">
            from commit to production.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-6 text-white/60">
          {profile.summary} {profile.motto}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-white/80"
          >
            View GitHub Projects
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 bg-transparent px-6 text-sm font-medium text-white transition-colors hover:bg-white/5"
          >
            Get in Touch
          </a>
        </div>

        <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-white/10 bg-black/70 p-6 text-left shadow-2xl backdrop-blur">
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <span className="size-3 rounded-full bg-red-500/80" />
            <span className="size-3 rounded-full bg-yellow-500/80" />
            <span className="size-3 rounded-full bg-green-500/80" />
            <span className="ml-2 font-mono text-xs text-white/50">hitesh@devops: ~/portfolio</span>
          </div>

          <div className="space-y-3 font-mono text-sm text-white/80">
            <p>
              <span className="text-emerald-400">hitesh@devops</span>
              <span className="text-white/50">:~$</span> <span className="text-white">whoami</span>
            </p>
            <p className="pl-4 text-white/60">Hitesh Singh — DevOps Engineer</p>

            <p>
              <span className="text-emerald-400">hitesh@devops</span>
              <span className="text-white/50">:~$</span> <span className="text-white">cat about.yaml</span>
            </p>
            <p className="pl-4 text-white/60">name: Hitesh Singh</p>
            <p className="pl-4 text-white/60">role: DevOps Engineer</p>
            <p className="pl-4 text-white/60">focus: [CI/CD, Containers, Kubernetes, IaC, Monitoring]</p>

            <p>
              <span className="text-emerald-400">hitesh@devops</span>
              <span className="text-white/50">:~$</span> <span className="text-white">echo $MOTTO</span>
            </p>
            <p className="pl-4 text-emerald-400">Automate the path from commit to production.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
