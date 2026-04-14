import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const year = 2026;

  return (
    <footer
      className="border-t py-16 px-6"
      style={{ borderColor: 'rgba(135,168,120,0.2)', background: 'var(--mist)' }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo + links */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          <AppLogo size={28} text="Living Grove" iconName="HeartIcon" />
          <div
            className="flex items-center gap-1 text-sm font-medium flex-wrap justify-center"
            style={{ color: 'var(--fern-dark)' }}
          >
            {['About', 'Species', 'Stories', 'Privacy', 'Terms']?.map((item, i, arr) => (
              <React.Fragment key={item}>
                <a
                  href="#"
                  className="hover:text-moss transition-colors duration-200 py-3"
                  style={{ color: 'var(--fern-dark)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--moss)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--fern-dark)')}
                >
                  {item}
                </a>
                {i < arr?.length - 1 && (
                  <span className="opacity-30 mx-1" style={{ color: 'var(--fern-dark)' }}>·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Social + copyright */}
        <div className="flex items-center gap-5">
          {/* Instagram */}
          <a
            href="#"
            className="transition-opacity hover:opacity-60"
            style={{ color: 'var(--fern-dark)' }}
            aria-label="Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zm1.5-4.87h.01"/>
            </svg>
          </a>
          <span className="text-xs font-medium" style={{ color: 'var(--fern-dark)' }}>
            © {year} Living Grove
          </span>
        </div>
      </div>
    </footer>
  );
}