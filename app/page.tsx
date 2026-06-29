import { SiteHeader } from '@/components/SiteHeader';
import { Hero } from '@/components/Hero';
import { SiteFooter } from '@/components/SiteFooter';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="contenido">
        <Hero />
      </main>
      <SiteFooter />
    </>
  );
}
