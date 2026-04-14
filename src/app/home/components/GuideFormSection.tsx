'use client';
import React, { useState, useEffect, useRef } from 'react';

export default function GuideFormSection() {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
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
      { threshold: 0.12 }
    );

    const targets = sectionRef.current?.querySelectorAll('[data-reveal]');
    targets?.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(28px)';
      htmlEl.style.transition = 'opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)';
      observer.observe(htmlEl);
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && email) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="guide"
      ref={sectionRef}
      className="py-32 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(168,196,154,0.5) 0%, var(--mist) 100%)' }}
    >
      {/* Atmospheric orbs */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'rgba(135,168,120,0.12)', filter: 'blur(120px)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'rgba(212,165,116,0.1)', filter: 'blur(100px)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          {/* Left — context copy */}
          <div data-reveal className="lg:w-1/2 space-y-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-10" style={{ background: 'var(--moss)' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--moss)' }}>
                Complimentary Resource
              </span>
            </div>

            <h2
              className="font-display leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--stone)', lineHeight: 1.0, letterSpacing: '-0.02em' }}
            >
              The Living Grove{' '}
              <span style={{ color: 'var(--moss)', fontWeight: 300 }}>Memorial Guide</span>
            </h2>

            <div className="space-y-4">
              {[
                'Selecting the ideal species for your climate, soil, and family vision',
                'Planning a meaningful planting ceremony — what to include and release',
                'Understanding long-term care and protection for your memorial tree',
                'Exploring the science of remembrance: how forests help us heal',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(45,90,61,0.12)' }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--moss)' }}>
                      <path d="M20 6 9 17l-5-5"/>
                    </svg>
                  </div>
                  <p className="text-sm font-light leading-relaxed" style={{ color: 'var(--stone-mid)' }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs font-light italic" style={{ color: 'var(--fern-dark)' }}>
              A comprehensive 32-page guide. No obligations, no marketing — just wisdom from the forest and the families who've found peace through Living Grove.
            </p>
          </div>

          {/* Right — form card */}
          <div data-reveal className="lg:w-1/2 w-full">
            <div className="relative max-w-sm mx-auto group">
              {/* Soft glow behind card */}
              <div
                className="absolute -inset-1 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-all duration-700"
                style={{ background: 'linear-gradient(135deg, var(--moss) 0%, var(--fern) 100%)' }}
              />

              {/* Card */}
              <div
                className="relative rounded-2xl p-8 md:p-10 border"
                style={{
                  background: 'var(--mist)',
                  borderColor: 'rgba(135,168,120,0.2)',
                  boxShadow: '0 24px 64px rgba(26,31,28,0.08)',
                }}
              >
                {/* Decorative notches */}
                <div
                  className="absolute top-1/2 -left-3 w-6 h-6 rounded-full shadow-inner"
                  style={{ background: 'var(--fern-light)' }}
                />
                <div
                  className="absolute top-1/2 -right-3 w-6 h-6 rounded-full shadow-inner"
                  style={{ background: 'var(--fern-light)' }}
                />

                {!submitted ? (
                  <>
                    {/* Card header */}
                    <div
                      className="pb-6 mb-6 border-b border-dashed"
                      style={{ borderColor: 'rgba(135,168,120,0.2)' }}
                    >
                      <span
                        className="block text-xs font-bold uppercase tracking-widest mb-2"
                        style={{ color: 'var(--fern-dark)' }}
                      >
                        Free Guide
                      </span>
                      <span
                        className="font-display text-3xl block"
                        style={{ color: 'var(--stone)' }}
                      >
                        Memorial Guide
                      </span>
                      <p className="text-sm font-light mt-2" style={{ color: 'var(--stone-mid)' }}>
                        Simply share your name and email. Healing begins with a single step.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="space-y-1.5">
                        <label
                          className="text-xs font-semibold uppercase tracking-widest"
                          style={{ color: 'var(--stone-mid)' }}
                        >
                          First Name
                        </label>
                        <input
                          type="text"
                          placeholder="Your first name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                          className="w-full rounded-lg px-5 py-3.5 text-sm border transition-colors duration-200"
                          style={{
                            background: 'var(--mist)',
                            borderColor: 'rgba(135,168,120,0.25)',
                            color: 'var(--stone)',
                          }}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          className="text-xs font-semibold uppercase tracking-widest"
                          style={{ color: 'var(--stone-mid)' }}
                        >
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="w-full rounded-lg px-5 py-3.5 text-sm border transition-colors duration-200"
                          style={{
                            background: 'var(--mist)',
                            borderColor: 'rgba(135,168,120,0.25)',
                            color: 'var(--stone)',
                          }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-lg text-sm font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg btn-shimmer flex items-center justify-center gap-2"
                        style={{
                          background: 'var(--moss)',
                          color: 'var(--mist)',
                          boxShadow: '0 8px 24px rgba(45,90,61,0.25)',
                          marginTop: '1.5rem',
                        }}
                      >
                        Send Me the Guide
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                          <polyline points="7 10 12 15 17 10"/>
                          <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                      </button>

                      <p
                        className="text-center text-xs font-light"
                        style={{ color: 'var(--fern-dark)' }}
                      >
                        Your privacy matters. We'll never share your information.
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="text-center space-y-6 py-8">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
                      style={{ background: 'rgba(45,90,61,0.1)' }}
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--moss)' }}>
                        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                        <path d="m9 12 2 2 4-4"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-2xl mb-2" style={{ color: 'var(--stone)' }}>
                        Thank you, {firstName}.
                      </p>
                      <p className="text-sm font-light leading-relaxed" style={{ color: 'var(--stone-mid)' }}>
                        Your guide is on its way. In the meantime, explore stories from families who've found comfort through Living Grove.
                      </p>
                    </div>
                    <a
                      href="#stories"
                      className="inline-flex items-center gap-2 text-sm font-medium border-b pb-0.5"
                      style={{ color: 'var(--moss)', borderColor: 'rgba(45,90,61,0.3)' }}
                    >
                      Read memorial stories
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}