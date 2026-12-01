'use client';

import { GitBranch } from 'lucide-react';

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'What I Do' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0c0c0c]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="text-lg font-semibold tracking-tight text-white">
          hitesh<span className="text-accent">.devops</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="https://github.com/hiteshsingh01"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white"
        >
          <GitBranch className="size-4" />
          GitHub
        </a>
      </nav>
    </header>
  );
}
