'use client';
import React, { useEffect, useRef } from 'react';

const ecologyFacts = [
  {
    number: '01',
    title: 'Roots Run Deeper Than Memory',
    body: `A white oak's root system can extend three times the width of its canopy, reaching depths of 20 feet or more. These roots don't follow straight paths — they seek water, minerals, and connection with neighboring trees. Memory works the same way: not linear, but reaching outward and downward, finding nourishment in unexpected places.`,
    accent: 'var(--moss)',
    stat: '3x',
    statLabel: 'Root spread vs canopy width',
  },
  {
    number: '02',
    title: 'The Forest Beneath the Forest',
    body: `Beneath every tree we plant lies a vast mycorrhizal network — fungal threads connecting root to root across acres of woodland. Scientists call this the "wood wide web." Your memorial tree becomes a node in this ancient conversation, sharing nutrients and signals with its forest neighbors.`,
    accent: 'var(--fern-dark)',
    stat: '450M',
    statLabel: 'Years of fungal networks on Earth',
  },
  {
    number: '03',
    title: 'A Legacy Measured in Centuries',
    body: `Eastern white pines live 200 to 400 years. Sugar maples often exceed 300. When you establish a memorial grove, you're not simply marking a loss — you're initiating a legacy. Generations yet unborn will walk beneath these branches, finding shade and solace in your act of remembrance.`,
    accent: 'var(--stone-mid)',
    stat: '300+',
    statLabel: 'Years for legacy hardwoods',
  },
];

export default function EcologySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    const targets = sectionRef.current?.querySelectorAll('[data-reveal]');
    targets?.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(32px)';
      htmlEl.style.transition = `opacity 1s cubic-bezier(0.22,1,0.36,1) ${i * 80}ms, transform 1s cubic-bezier(0.22,1,0.36,1) ${i * 80}ms`;
      observer.observe(htmlEl);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="ecology"
      ref={sectionRef}
      className="py-32 px-6"
      style={{ background: 'linear-gradient(180deg, rgba(168,196,154,0.4) 0%, var(--mist) 100%)' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div data-reveal className="max-w-2xl mb-20 space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-10" style={{ background: 'var(--moss)' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--moss)' }}>
              The Science of Remembrance
            </span>
          </div>
          <h2
            className="font-display leading-tight"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', color: 'var(--stone)', lineHeight: 1.0, letterSpacing: '-0.02em' }}
          >
            Why Trees Outlast{' '}
            <span style={{ color: 'var(--moss)', fontWeight: 300 }}>Stone</span>
          </h2>
          <p className="text-lg font-light leading-relaxed" style={{ color: 'var(--stone-mid)' }}>
            Three truths we've learned from the forest about creating memorials that truly endure.
          </p>
        </div>

        {/* Fact cards — asymmetric bento-inspired */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {ecologyFacts.map((fact, idx) => (
            <div
              key={idx}
              data-reveal
              className={`relative group rounded-2xl p-8 lg:p-10 border transition-all duration-500 cursor-default ${
                idx === 1 ? 'md:mt-8' : ''
              } ${idx === 2 ? 'md:mt-4' : ''}`}
              style={{
                background: idx === 0
                  ? 'var(--stone)'
                  : idx === 1
                  ? 'rgba(247,249,247,0.9)'
                  : 'var(--mist)',
                borderColor: idx === 0
                  ? 'transparent' :'rgba(135,168,120,0.2)',
              }}
            >
              {/* Number */}
              <span
                className="font-display text-6xl font-light leading-none mb-6 block opacity-15"
                style={{ color: idx === 0 ? 'var(--fern-light)' : 'var(--fern)' }}
              >
                {fact.number}
              </span>

              {/* Stat callout */}
              <div className="mb-6">
                <span
                  className="font-display text-4xl font-light block"
                  style={{ color: idx === 0 ? 'var(--amber-light)' : fact.accent }}
                >
                  {fact.stat}
                </span>
                <span
                  className="text-xs uppercase tracking-widest font-semibold"
                  style={{ color: idx === 0 ? 'rgba(247,249,247,0.6)' : 'var(--fern-dark)' }}
                >
                  {fact.statLabel}
                </span>
              </div>

              <h3
                className="font-display text-xl lg:text-2xl mb-4 leading-tight"
                style={{ color: idx === 0 ? 'var(--mist)' : 'var(--stone)' }}
              >
                {fact.title}
              </h3>
              <p
                className="text-sm leading-relaxed font-light"
                style={{ color: idx === 0 ? 'rgba(247,249,247,0.8)' : 'var(--stone-mid)' }}
              >
                {fact.body}
              </p>

              {/* Decorative line */}
              <div
                className="absolute bottom-0 left-8 right-8 h-px opacity-15 rounded-full"
                style={{ background: idx === 0 ? 'var(--fern)' : 'var(--fern-light)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}