import type { Metadata } from 'next';
import StudioHero from '@/components/sections/StudioHero';
import TrustBar from '@/components/sections/TrustBar';
import ProductTabs from '@/components/sections/ProductTabs';
import BrandShowcase from '@/components/sections/BrandShowcase';
import XpedentTeaser from '@/components/sections/XpedentTeaser';
import FeaturedSystems from '@/components/sections/FeaturedSystems';
import TrainingSection from '@/components/sections/TrainingSection';
import WorkshopSection from '@/components/sections/WorkshopSection';
import AboutSection from '@/components/sections/AboutSection';
import ClientLogosStrip from '@/components/sections/ClientLogosStrip';
import { CATALOG_LIVE } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'ציוד דנטלי',
  description: 'DES דנטלי — טורבינות, זוויתנים, ידיתנים, מקדחים ויחידות טיפול מ-Jinme, MK-dent, MDT ו-AJAX, ומעבדת תיקונים בבת ים.',
  alternates: { canonical: '/dental' },
};

export default function DentalHomePage() {
  return (
    <>
      <StudioHero side="dental" />
      <TrustBar />
      <XpedentTeaser />
      {/* DB-driven product grid — only shown once the catalog is live */}
      {CATALOG_LIVE && <ProductTabs side="dental" />}
      <BrandShowcase />
      <FeaturedSystems />
      <TrainingSection />
      <WorkshopSection />
      <AboutSection />
      <ClientLogosStrip />
    </>
  );
}
