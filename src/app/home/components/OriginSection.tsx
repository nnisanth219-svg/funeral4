'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const storyBlocks = [
{
  side: 'left',
  image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80",
  imageAlt: 'Morning light filtering through dense forest canopy with tall trees',
  label: 'Allegheny National Forest, PA · 2018',
  heading: 'Where It Began',
  body: `My grandmother kept a journal for sixty years. When she passed, I found her last entry: "Plant something where my ashes fall. I want to be useful."\n\nI drove to the old family cabin in the Pennsylvania woods — a place where she taught me to identify red oaks by their leaf lobes. With a simple spade and a seedling from the local nursery, I planted an Eastern White Pine at the edge of the clearing. It felt less like a burial and more like a beginning.`
},
{
  side: 'right',
  image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&q=80",
  imageAlt: 'Young pine tree standing in morning forest light',
  label: 'Three years later',
  heading: 'What Grew From Grief',
  body: `That sapling reached twelve feet by the third autumn. Its needles filtered the morning light onto the forest floor, and deer began resting in its shade. A family of chickadees nested in its branches the following spring.\n\nI returned on the anniversary of her passing not to mourn, but to witness. The tree had become something I hadn't expected — not a monument, but a companion. Still growing. Still present.`
},
{
  side: 'left',
  image: "https://images.unsplash.com/photo-1507041957456-9c397ce39c97?w=800&q=80",
  imageAlt: 'Expansive forest landscape with layers of green trees stretching to the horizon',
  label: 'What became Living Grove',
  heading: 'Our Purpose Today',
  body: `I began helping others create similar memorials — not as a service at first, but because friends asked, then friends of friends. So many people held ashes in closets, searching for meaning beyond a plaque on a wall.\n\nLiving Grove now plants native trees across the Eastern woodlands and beyond. We select species that belong in each ecosystem — trees that will stand for centuries, shelter wildlife, and offer families a place to return, season after season.`
}];


export default function OriginSection() {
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
      htmlEl.style.transform = 'translateY(36px)';
      htmlEl.style.transition = 'opacity 1.1s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1)';
      observer.observe(htmlEl);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="origin"
      ref={sectionRef}
      className="py-32 px-6"
      style={{ background: 'var(--mist)' }}>

      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <div data-reveal className="flex items-center gap-3 mb-20">
          <span className="h-px w-12" style={{ background: 'var(--moss)' }} />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--moss)' }}>
            Our Journey
          </span>
        </div>

        {/* Story blocks */}
        <div className="space-y-32">
          {storyBlocks.map((block, idx) =>
          <div
            key={idx}
            data-reveal
            className={`grid md:grid-cols-2 gap-12 lg:gap-20 items-center ${
            block.side === 'right' ? '' : ''}`
            }>

              {/* Image — alternates side */}
              <div
              className={`relative group ${
              block.side === 'right' ? 'md:order-2' : 'md:order-1'}`
              }>

                {/* Rotating circular text */}
                {idx === 0 &&
              <div className="absolute -bottom-8 -right-8 z-20 hidden lg:block">
                    <div className="animate-spin-slow w-24 h-24">
                      <svg viewBox="0 0 100 100" className="w-full h-full" style={{ color: 'var(--stone-mid)' }}>
                        <path
                      id="circlePath"
                      d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                      fill="transparent" />

                        <text style={{ fontSize: '10px', fontFamily: 'Inter', fontWeight: 500, letterSpacing: '0.15em', fill: 'currentColor', textTransform: 'uppercase' }}>
                          <textPath href="#circlePath">Growing · With Memory · Living Grove ·</textPath>
                        </text>
                      </svg>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full" style={{ background: 'var(--fern)' }} />
                    </div>
                  </div>
              }

                {/* Main image — arch shape on first */}
                <div
                className={`overflow-hidden shadow-xl ${
                idx === 0 ? 'mask-arch' : 'rounded-2xl'} group-hover:shadow-2xl transition-shadow duration-700`
                }
                style={{ aspectRatio: idx === 0 ? '3/4' : '16/10' }}>

                  <AppImage
                  src={block.image}
                  alt={block.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw" />

                </div>

                {/* Location label */}
                <div
                className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-lg z-10">

                  <span
                  className="text-xs font-medium tracking-wide"
                  style={{ color: 'var(--stone-mid)' }}>

                    {block.label}
                  </span>
                </div>
              </div>

              {/* Text */}
              <div
              className={`space-y-6 ${
              block.side === 'right' ? 'md:order-1' : 'md:order-2'}`
              }>

                <h2
                className="font-display leading-tight"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', color: 'var(--stone)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>

                  {block.heading}
                </h2>
                {block.body.split('\n\n').map((para, pi) =>
              <p
                key={pi}
                className="text-lg leading-relaxed font-light"
                style={{ color: 'var(--stone-mid)' }}>

                    {para}
                  </p>
              )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}