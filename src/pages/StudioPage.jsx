import { useRef } from 'react';
import Cursor from '../components/Cursor';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MarqueeStrip from '../components/MarqueeStrip';
import ContactForm from '../components/ContactForm';
import ContactDetails from '../components/ContactDetails';
import Hero from '../components/studio/Hero';
import Intro from '../components/studio/Intro';
import FeaturedProjects from '../components/studio/FeaturedProjects';
import Services from '../components/studio/Services';
import Expertise from '../components/studio/Expertise';
import Process from '../components/studio/Process';
import Testimonials from '../components/studio/Testimonials';
import CTABand from '../components/studio/CTABand';
import { useIntroCurtain } from '../hooks/useIntroCurtain';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useReveal } from '../hooks/useReveal';
import { useHashScroll } from '../hooks/useHashScroll';
import { STUDIO_MARQUEE_ITEMS, STUDIO_CONTACT_FIELDS } from '../data/studio';
import { BRAND } from '../data/brand';

export default function StudioPage() {
  const curtainRef = useRef(null);
  const pageRef = useRef(null);
  const torchRef = useRef(null);

  useIntroCurtain(curtainRef);
  useSmoothScroll();
  useReveal(pageRef);
  useHashScroll();

  return (
    <div ref={pageRef} data-resp="root" lang="el" style={{ width: '100%', background: 'var(--bg)', overflowX: 'clip', cursor: 'none' }}>
      <div
        id="curtain"
        ref={curtainRef}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 200,
          background: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'opacity .85s cubic-bezier(.16,1,.3,1)',
          pointerEvents: 'none',
        }}
      >
        <span style={{ fontSize: 'clamp(22px,3vw,44px)', fontWeight: 300, letterSpacing: '0.14em', color: 'var(--ink-deep)' }}>{BRAND.name}</span>
      </div>

      <Cursor torchRef={torchRef} />
      <Header />

      <Hero torchRef={torchRef} />
      <Intro />
      <MarqueeStrip items={STUDIO_MARQUEE_ITEMS} duration={40} borderTop />
      <FeaturedProjects />
      <Services />
      <Expertise />
      <Process />
      <Testimonials />
      <CTABand />

      <section
        id="contact"
        data-resp="contact"
        data-screen-label="Contact"
        style={{ padding: '0 26px 90px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(400px,1fr))', gap: 70, alignItems: 'start' }}
      >
        <div>
          <h2
            data-reveal=""
            style={{ margin: '0 0 20px', fontWeight: 300, fontSize: 'clamp(24px,2.8vw,42px)', lineHeight: 1.2, letterSpacing: '0.005em', textTransform: 'uppercase' }}
          >
            Ας μιλήσουμε για
            <br />
            τον χώρο σας
          </h2>
          <p data-reveal="" style={{ margin: '0 0 40px', maxWidth: 400, fontSize: 12, lineHeight: 1.95, color: 'var(--ink-soft)' }}>
            Πείτε μας λίγα λόγια για το έργο σας και επικοινωνούμε μαζί σας για ένα πρώτο ραντεβού — δια ζώσης ή online.
          </p>
          <ContactDetails />
        </div>
        <div data-reveal="">
          <div style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--label)', marginBottom: 26 }}>
            Τα στοιχεία σας
          </div>
          <ContactForm fields={STUDIO_CONTACT_FIELDS} />
        </div>
      </section>

      <Footer />

      
    </div>
  );
}
