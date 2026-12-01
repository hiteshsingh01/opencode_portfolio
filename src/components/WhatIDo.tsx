'use client';

import { GitBranch, Container, Server, Network } from 'lucide-react';
import { whatIDo } from '@/lib/data';

const icons = [GitBranch, Container, Server, Network];

export default function WhatIDo() {
  return (
    <section id="work" className="relative border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">what_i_do</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            What I Do
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {whatIDo.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/40 hover:bg-white/[0.04]"
              >
                <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
