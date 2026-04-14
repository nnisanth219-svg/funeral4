'use client';
import React, { useEffect, useRef } from 'react';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = heroRef.current?.querySelectorAll('[data-hero-anim]');
    elements?.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(28px)';
      setTimeout(() => {
        htmlEl.style.transition = `opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1)`;
        htmlEl.style.opacity = '1';
        htmlEl.style.transform = 'translateY(0)';
      }, 120 + i * 160);
    });
  }, []);

  return (
    <header
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
      style={{ background: 'var(--mist)' }}
    >
      {/* Atmospheric blur orbs */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'rgba(135,168,120,0.12)', filter: 'blur(120px)' }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'rgba(212,165,116,0.15)', filter: 'blur(100px)' }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto space-y-10">

        {/* Badge */}
        <div
          data-hero-anim
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border"
          style={{
            borderColor: 'rgba(135,168,120,0.25)',
            background: 'rgba(247,249,247,0.8)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: 'var(--moss)' }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--fern-dark)' }}
          >
            Living Memorials · Native Tree Planting
          </span>
        </div>

        {/* Main headline */}
        <h1
          data-hero-anim
          className="font-display leading-none tracking-tight text-balance"
          style={{
            fontSize: 'clamp(3rem, 9vw, 8rem)',
            color: 'var(--stone)',
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
          }}
        >
          Memory Takes Root{' '}
          <span
            style={{ color: 'var(--moss)', fontWeight: 300 }}
          >
            & Grows.
          </span>
        </h1>

        {/* Subheadline */}
        <div data-hero-anim className="space-y-3 max-w-2xl mx-auto">
          <p
            className="text-sm font-medium uppercase tracking-[0.25em]"
            style={{ color: 'var(--fern)' }}
          >
            Latest Memorial Planted
          </p>
          <p
            className="font-display text-base font-light"
            style={{ color: 'var(--stone-mid)' }}
          >
            Eastern White Pine for Margaret Chen — Planted March 2026 in the Allegheny Highlands
          </p>
        </div>

        {/* CTAs */}
        <div
          data-hero-anim
          className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4"
        >
          <a
            href="#guide"
            className="px-8 py-4 rounded-lg text-sm font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg btn-shimmer"
            style={{
              background: 'var(--moss)',
              color: 'var(--mist)',
              boxShadow: '0 8px 32px rgba(45,90,61,0.2)',
            }}
          >
            Request Your Memorial Guide
          </a>
          <a
            href="#stories"
            className="px-8 py-4 rounded-lg text-sm font-medium tracking-wide transition-all duration-300 border"
            style={{
              borderColor: 'var(--fern)',
              color: 'var(--stone-mid)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(135,168,120,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            Explore Memorial Stories
          </a>
        </div>
      </div>

      {/* Wave SVG bottom — moss tones */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-0">
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="w-full h-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="rgba(135,168,120,0.3)"
            d="M0,160L60,149.3C120,139,240,117,360,117.3C480,117,600,139,720,154.7C840,171,960,181,1080,165.3C1200,149,1320,107,1380,85.3L1440,64L1440,220L0,220Z"
          />
          <path
            fill="rgba(168,196,154,0.5)"
            d="M0,192L80,181.3C160,171,320,149,480,154.7C640,160,800,192,960,186.7C1120,181,1280,139,1360,117.3L1440,96L1440,220L0,220Z"
          />
        </svg>
      </div>

      {/* Scroll cue */}
      <div
        data-hero-anim
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span
          className="text-xs uppercase tracking-widest font-medium"
          style={{ color: 'var(--fern)' }}
        >
          Discover
        </span>
        <div
          className="w-px h-10 animate-pulse"
          style={{ background: 'linear-gradient(to bottom, var(--fern), transparent)' }}
        />
      </div>
    </header>
  );
}