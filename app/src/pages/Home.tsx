import Hero from '@/sections/Hero';
import CTA from '@/sections/CTA';
// import { PageTransition } from '@/components/PageTransition';

export default function Home() {
  return (
    // <PageTransition>
      <>
        <div id="hero">
          <Hero />
        </div>
        <CTA />
      </>
    // </PageTransition>
  );
}
