import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" />
      <SiteFooter />
    </>
  );
}
