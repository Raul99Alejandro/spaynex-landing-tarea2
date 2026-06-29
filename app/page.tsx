import { SiteHeader } from '@/components/SiteHeader';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { Metrics } from '@/components/Metrics';
import { Developers } from '@/components/Developers';
import { AccessCta } from '@/components/AccessCta';
import { SiteFooter } from '@/components/SiteFooter';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Features />
        <HowItWorks />
        <Metrics />
        <Developers />
        <AccessCta />
      </main>
      <SiteFooter />
    </>
  );
}
