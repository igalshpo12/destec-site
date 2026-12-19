import SideChooser from '@/components/sections/SideChooser';
import TrustBar from '@/components/sections/TrustBar';
import WorkshopSection from '@/components/sections/WorkshopSection';
import AboutSection from '@/components/sections/AboutSection';
import ClientLogosStrip from '@/components/sections/ClientLogosStrip';

// Entry page — "dental or medical?". Visitors who already chose are sent straight to their
// side by src/proxy.ts; the two real home pages are /dental and /medical.
export default function EntryPage() {
  return (
    <>
      <SideChooser />
      <TrustBar />
      <WorkshopSection />
      <AboutSection />
      <ClientLogosStrip />
    </>
  );
}
