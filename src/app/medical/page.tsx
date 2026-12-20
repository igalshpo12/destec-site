import type { Metadata } from 'next';
import StoreHome from '@/components/home/StoreHome';
import WorkshopSection from '@/components/sections/WorkshopSection';
import AboutSection from '@/components/sections/AboutSection';
import ClientLogosStrip from '@/components/sections/ClientLogosStrip';

// catalogue-driven: rebuilt in the background at most every 10 minutes
export const revalidate = 600;

export const metadata: Metadata = {
  title: 'ציוד רפואי',
  description: 'DES רפואי — מנועי ניתוח ושאיבה כירורגית של NOUVAG, אלקטרוכירורגיה Surtron של LED SpA וציוד לרפואה כללית.',
  alternates: { canonical: '/medical' },
};

export default function MedicalHomePage() {
  return (
    <>
      <StoreHome side="medical" />
      <WorkshopSection />
      <AboutSection />
      <ClientLogosStrip />
    </>
  );
}
