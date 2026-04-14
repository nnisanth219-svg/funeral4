'use client';
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import OriginSection from './components/OriginSection';
import EcologySection from './components/EcologySection';
import SpeciesSection from './components/SpeciesSection';
import StoriesSection from './components/StoriesSection';
import GuideFormSection from './components/GuideFormSection';

export default function HomePage() {
  return (
    <main style={{ background: 'var(--cream)' }}>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      <Header />
      <HeroSection />
      <OriginSection />
      <EcologySection />
      <SpeciesSection />
      <StoriesSection />
      <GuideFormSection />
      <Footer />
    </main>
  );
}