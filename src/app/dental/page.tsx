import type { Metadata } from 'next';
import StoreHome from '@/components/home/StoreHome';
import XpedentTeaser from '@/components/sections/XpedentTeaser';
import TrainingSection from '@/components/sections/TrainingSection';
import WorkshopSection from '@/components/sections/WorkshopSection';
import AboutSection from '@/components/sections/AboutSection';
import ClientLogosStrip from '@/components/sections/ClientLogosStrip';

// catalogue-driven: rebuilt in the background at most every 10 minutes
export const revalidate = 600;

export const metadata: Metadata = {
  title: 'ציוד דנטלי',
  description: 'DES דנטלי — טורבינות, זוויתנים, ידיתנים, מקדחים ויחידות טיפול מ-Jinme, MK-dent, MDT ו-AJAX, ומעבדת תיקונים בבת ים.',
  alternates: { canonical: '/dental' },
};

export default function DentalHomePage() {
  return (
    <>
      <StoreHome side="dental" />
      <XpedentTeaser />
      <TrainingSection />
      <WorkshopSection />
      <AboutSection />
      <ClientLogosStrip />
    </>
  );
}
