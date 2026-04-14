'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const memorialStories = [
{
  name: 'Margaret Chen',
  dates: '1945 – 2025',
  tree: 'Eastern White Pine',
  location: 'Allegheny Highlands, PA',
  planted: 'March 2026',
  story: '"She taught us to listen for the wind in the pines. We planted where she used to sit and read. Now the needles whisper her stories back to us."',
  by: '— Her daughter, Rebecca',
  image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80",
  imageAlt: 'Eastern white pine forest with soft morning light filtering through needles'
},
{
  name: 'Robert James Morrison',
  dates: '1938 – 2024',
  tree: 'Sugar Maple',
  location: 'Vermont Green Mountains',
  planted: 'October 2024',
  story: '"He lived for autumn. Every year he would drive the back roads just to watch the maples turn. Now his tree puts on the show he loved most."',
  by: '— His wife, Patricia',
  image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80",
  imageAlt: 'Sugar maple tree with brilliant orange and red autumn foliage'
},
{
  name: 'Sandra Okonkwo',
  dates: '1962 – 2023',
  tree: 'Eastern Redbud',
  location: 'Shenandoah Valley, VA',
  planted: 'April 2023',
  story: '"She was a gardener who loved the first blooms of spring. The redbud flowers each year on her birthday. We call it Sandra\'s hello."',
  by: '— Her sister, Angela',
  image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80",
  imageAlt: 'Eastern redbud with pink blossoms in a spring woodland setting'
},
{
  name: 'William & Eleanor Hayes',
  dates: '1941–2019 · 1943–2021',
  tree: 'Two White Pines',
  location: 'Adirondack Park, NY',
  planted: 'June 2021',
  story: '"Married 58 years, buried nowhere near each other — one wanted cremation, the other burial. We planted twin pines so they could grow together."',
  by: '— Their children, Mark and Lisa',
  image: "https://images.unsplash.com/photo-1507041957456-9c397ce39c97?w=800&q=80",
  imageAlt: 'Two tall white pines standing together in a misty forest'
}];


export default function StoriesSection() {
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
    targets?.forEach((el) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(28px)';
      htmlEl.style.transition = 'opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1s cubic-bezier(0.22,1,0.36,1)';
      observer.observe(htmlEl);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stories"
      ref={sectionRef}
      className="py-32 overflow-hidden"
      style={{ background: 'var(--stone)' }}>

      {/* Section header */}
      <div className="px-6 max-w-6xl mx-auto mb-12">
        <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-10" style={{ background: 'var(--fern)' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--fern)' }}>
                Living Memorials
              </span>
            </div>
            <h2
              className="font-display leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--mist)', lineHeight: 1.0, letterSpacing: '-0.02em' }}>
              Stories Still{' '}
              <span style={{ color: 'var(--fern-light)', fontWeight: 300 }}>Unfolding</span>
            </h2>
          </div>

          {/* Scroll controls (decorative) */}
          <div className="flex gap-2">
            <div
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-200"
              style={{ borderColor: 'rgba(247,249,247,0.15)', color: 'rgba(247,249,247,0.4)' }}>

              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </div>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: 'var(--fern)', color: 'var(--stone)' }}>

              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal scroll cards */}
      <div
        className="flex overflow-x-auto gap-5 px-6 pb-6 no-scrollbar"
        style={{ scrollSnapType: 'x mandatory' }}>

        {memorialStories.map((story, idx) =>
        <div
          key={idx}
          className="min-w-[320px] md:min-w-[400px] rounded-2xl overflow-hidden border flex-shrink-0 group transition-all duration-500 hover:border-opacity-40"
          style={{
            scrollSnapAlign: 'center',
            borderColor: 'rgba(247,249,247,0.1)',
            background: 'rgba(47,54,50,0.4)'
          }}>

            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <AppImage
              src={story.image}
              alt={story.imageAlt}
              fill
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="400px" />

              <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(26,31,28,0.85) 100%)' }} />

              {/* Tree badge */}
              <div className="absolute bottom-3 left-4">
                <span
                className="text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded-lg"
                style={{ background: 'var(--fern)', color: 'var(--stone)' }}>

                  {story.tree}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-7 space-y-4">
              {/* Quote icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--fern-light)', opacity: 0.6 }}>
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
              </svg>

              <p className="font-display italic text-lg leading-relaxed" style={{ color: 'rgba(247,249,247,0.9)' }}>
                {story.story}
              </p>
              <p className="text-xs font-medium" style={{ color: 'var(--fern-light)' }}>
                {story.by}
              </p>

              {/* Divider */}
              <div className="h-px w-12" style={{ background: 'rgba(247,249,247,0.15)' }} />

              {/* Meta */}
              <div className="space-y-1">
                <p className="font-display text-base" style={{ color: 'var(--mist)' }}>
                  {story.name}
                </p>
                <p className="text-xs font-light" style={{ color: 'var(--fern-light)' }}>
                  {story.dates}
                </p>
                <p className="text-xs" style={{ color: 'rgba(135,168,120,0.7)' }}>
                  {story.location} · {story.planted}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Secondary CTA */}
      <div className="px-6 mt-10 text-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-medium border-b pb-0.5 transition-colors duration-200"
          style={{ color: 'var(--fern-light)', borderColor: 'rgba(135,168,120,0.3)' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--mist)';
            e.currentTarget.style.borderColor = 'var(--mist)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--fern-light)';
            e.currentTarget.style.borderColor = 'rgba(135,168,120,0.3)';
          }}>

          View all memorial stories
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14m-7-7 7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>);

}