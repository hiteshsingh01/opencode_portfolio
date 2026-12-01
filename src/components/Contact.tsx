import { profile } from '@/lib/data';
import SectionHeading from './SectionHeading';

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="contact"
          title="Let&apos;s Automate the Path"
          description="Have a pipeline, cloud, or DevOps challenge? I&apos;m happy to talk through it."
        />

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black transition-colors hover:bg-white/80"
          >
            Email Me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-6 text-sm text-white transition-colors hover:bg-white/5"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/10 px-6 text-sm text-white transition-colors hover:bg-white/5"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
