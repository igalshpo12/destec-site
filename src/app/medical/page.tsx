import type { Metadata } from 'next';
import StudioHero from '@/components/sections/StudioHero';
import TrustBar from '@/components/sections/TrustBar';
import ProductTabs from '@/components/sections/ProductTabs';
import FeaturedSystems from '@/components/sections/FeaturedSystems';
import GeneralMedSection from '@/components/sections/GeneralMedSection';
import WorkshopSection from '@/components/sections/WorkshopSection';
import AboutSection from '@/components/sections/AboutSection';
import ClientLogosStrip from '@/components/sections/ClientLogosStrip';
import { CATALOG_LIVE } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'ציוד רפואי',
  description: 'DES רפואי — מנועי ניתוח ושאיבה כירורגית של NOUVAG, אלקטרוכירורגיה Surtron של LED SpA וציוד לרפואה כללית.',
  alternates: { canonical: '/medical' },
};

export default function MedicalHomePage() {
  return (
    <>
      <StudioHero side="medical" />
      <TrustBar />
      <GeneralMedSection />
      {CATALOG_LIVE && <ProductTabs side="medical" />}
      <FeaturedSystems />
      <WorkshopSection />
      <AboutSection />
      <ClientLogosStrip />
    </>
  );
}
