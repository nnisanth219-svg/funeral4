'use client';
import React, { useState, useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const species = [
{
  name: 'Eastern White Pine',
  latin: 'Pinus strobus',
  climate: 'Northeast · Appalachian',
  lifespan: '200–400 years',
  description: 'The tallest native pine in the East, with soft blue-green needles that whisper in the wind. Thrives in well-drained soils and creates dappled shade perfect for forest wildflowers. Grows 50–80 feet tall — a true legacy tree that dominates the canopy.',
  image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80",
  imageAlt: 'Eastern white pine with soft needle clusters against blue sky',
  tag: 'Most Selected',
  tagColor: 'var(--moss)',
  span: 'lg:col-span-2 lg:row-span-2'
},
{
  name: 'Sugar Maple',
  latin: 'Acer saccharum',
  climate: 'Great Lakes · Northeast',
  lifespan: '300–400 years',
  description: 'The monarch of eastern hardwoods, famous for brilliant orange and red autumn displays. Its dense wood and spreading crown provide excellent shade. A single mature maple supports hundreds of species of caterpillars and birds.',
  image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&q=80",
  imageAlt: 'Sugar maple tree with dense green canopy in summer',
  tag: 'Legacy Tree',
  tagColor: 'var(--amber-dark)',
  span: ''
},
{
  name: 'Eastern Redbud',
  latin: 'Cercis canadensis',
  climate: 'Eastern · Central US',
  lifespan: '50–75 years',
  description: 'A harbinger of spring, exploding with magenta blossoms before the leaves emerge. Its heart-shaped leaves and zigzag branches create visual interest year-round. A smaller tree perfect for intimate memorial spaces.',
  image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80",
  imageAlt: 'Eastern redbud covered in pink spring blossoms',
  tag: 'Spring Beauty',
  tagColor: 'var(--fern-dark)',
  span: ''
}];


export default function SpeciesSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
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
      { threshold: 0.08 }
    );

    const targets = sectionRef.current?.querySelectorAll('[data-reveal]');
    targets?.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(28px)';
      htmlEl.style.transition = `opacity 1s cubic-bezier(0.22,1,0.36,1) ${i * 100}ms, transform 1s cubic-bezier(0.22,1,0.36,1) ${i * 100}ms`;
      observer.observe(htmlEl);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="species"
      ref={sectionRef}
      className="py-32 px-6"
      style={{ background: 'var(--mist)' }}>

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4 max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10" style={{ background: 'var(--moss)' }} />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--moss)' }}>
                Native Species
              </span>
            </div>
            <h2
              className="font-display leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)', color: 'var(--stone)', lineHeight: 1.0, letterSpacing: '-0.02em' }}>
              Select Your{' '}
              <span style={{ color: 'var(--moss)', fontWeight: 300 }}>Memorial</span>
            </h2>
            <p className="text-base font-light leading-relaxed" style={{ color: 'var(--stone-mid)' }}>
              We plant exclusively native species suited to each region. A tree that belongs in its soil lives longer, grows stronger, and becomes part of the ecosystem.
            </p>
          </div>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid lg:grid-cols-3 lg:grid-rows-2 gap-5 mb-16">
          {species.map((sp, idx) =>
          <div
            key={idx}
            data-reveal
            className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ${sp.span}`}
            style={{ minHeight: idx === 0 ? '480px' : '280px' }}
            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}>

              {/* Image */}
              <div className="absolute inset-0">
                <AppImage
                src={sp.image}
                alt={sp.imageAlt}
                fill
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw" />

              </div>

              {/* Gradient overlay */}
              <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(to top, rgba(26,31,28,0.85) 0%, rgba(26,31,28,0.3) 50%, transparent 100%)'
              }} />


              {/* Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span
                className="px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-widest"
                style={{ background: sp.tagColor, color: 'var(--mist)' }}>

                  {sp.tag}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <p className="font-display italic text-lg mb-1" style={{ color: 'var(--fern-light)' }}>
                  {sp.latin}
                </p>
                <h3 className="font-display text-2xl mb-2" style={{ color: 'var(--mist)' }}>
                  {sp.name}
                </h3>

                <div className="flex gap-3 mb-3">
                  <span className="text-xs px-2 py-0.5 rounded-lg border" style={{ borderColor: 'rgba(247,249,247,0.25)', color: 'rgba(247,249,247,0.8)' }}>
                    {sp.climate}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-lg border" style={{ borderColor: 'rgba(247,249,247,0.25)', color: 'rgba(247,249,247,0.8)' }}>
                    {sp.lifespan}
                  </span>
                </div>

                {/* Expandable description */}
                <div
                className="overflow-hidden transition-all duration-500"
                style={{ maxHeight: openIdx === idx ? '200px' : '0px', opacity: openIdx === idx ? 1 : 0 }}>

                  <p className="text-sm font-light leading-relaxed pt-2" style={{ color: 'rgba(247,249,247,0.85)' }}>
                    {sp.description}
                  </p>
                </div>

                {/* Toggle hint */}
                <div
                className="flex items-center gap-1 mt-2 text-xs font-medium uppercase tracking-widest transition-opacity duration-300"
                style={{ color: 'rgba(247,249,247,0.5)' }}>

                  {openIdx === idx ? 'Close' : 'Learn more'}
                  <svg
                  width="12" height="12" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className={`transition-transform duration-300 ${openIdx === idx ? 'rotate-180' : ''}`}>

                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Primary CTA — after species education */}
        <div data-reveal className="text-center space-y-4">
          <p className="text-base font-light" style={{ color: 'var(--stone-mid)' }}>
            Uncertain which species suits your family's vision?
          </p>
          <a
            href="#guide"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-lg text-sm font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg btn-shimmer"
            style={{
              background: 'var(--moss)',
              color: 'var(--mist)',
              boxShadow: '0 8px 32px rgba(45,90,61,0.25)'
            }}>

            Request Your Memorial Guide
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    </section>);

}