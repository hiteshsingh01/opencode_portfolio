import { profile } from '@/lib/data';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="whoami"
          title="Meet Hitesh Singh"
          description="DevOps engineer who focuses on turning manual delivery into safe, repeatable, automated workflows."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-lg leading-8 text-white/70">
              I&apos;m Hitesh Singh, a DevOps Engineer based in Jaipur, India. My GitHub README puts
              it best: {profile.motto}
            </p>
            <p className="text-base leading-7 text-white/60">
              I build CI/CD pipelines, containerize applications, operate Kubernetes workloads, and
              automate infrastructure. The goal is simple: make releases predictable, auditable, and
              boring — in a good way.
            </p>
            <div className="flex flex-wrap gap-2">
              {['CI/CD', 'Containers', 'Kubernetes', 'IaC', 'Monitoring'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="h-fit rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h3 className="text-lg font-semibold text-white">Quick Facts</h3>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/50">Role</dt>
                <dd className="mt-1 text-sm text-white/90">{profile.role}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/50">Location</dt>
                <dd className="mt-1 text-sm text-white/90">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/50">Certified</dt>
                <dd className="mt-1 text-sm text-white/90">
                  Red Hat Certified System Administrator (RHCSA)
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/50">Education</dt>
                <dd className="mt-1 text-sm text-white/90">
                  B.Tech, Computer Science &amp; Engineering — Arya College of Engineering and IT
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
