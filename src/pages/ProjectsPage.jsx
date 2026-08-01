import { useEffect, useRef } from 'react';
import Cursor from '../components/Cursor';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MarqueeStrip from '../components/MarqueeStrip';
import ProjectsGrid from '../components/ProjectsGrid';
import ContactForm from '../components/ContactForm';
import { useIntroCurtain } from '../hooks/useIntroCurtain';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useReveal } from '../hooks/useReveal';
import { useParallax } from '../hooks/useParallax';
import { HERO_IMAGE, QUOTE_IMAGE, BAND_IMAGE } from '../data/projects';

export default function ProjectsPage() {
  const curtainRef = useRef(null);
  const pageRef = useRef(null);
  const heroImgRef = useRef(null);
  const heroTitleRef = useRef(null);

  useIntroCurtain(curtainRef);
  useSmoothScroll();
  useReveal(pageRef);
  useParallax(heroImgRef);

  useEffect(() => {
    const t = setTimeout(() => {
      const el = heroTitleRef.current;
      if (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    }, 620);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      ref={pageRef}
      data-resp="root"
      lang="el"
      style={{ width: '100%', background: '#EFEBE5', overflowX: 'clip', cursor: 'none' }}
    >
      <div
        id="curtain"
        ref={curtainRef}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 200,
          background: '#E7E2DB',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'opacity .85s cubic-bezier(.16,1,.3,1)',
          pointerEvents: 'none',
        }}
      >
        <span style={{ fontSize: 'clamp(22px,3vw,44px)', fontWeight: 300, letterSpacing: '0.14em', color: '#2B2622' }}>
          interior studio
        </span>
      </div>

      <Cursor />
      <Header />

      <section
        id="top"
        data-resp="phero"
        data-screen-label="Portfolio hero"
        style={{ height: '78vh', minHeight: 520, padding: '56px 22px 22px', display: 'flex' }}
      >
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden', borderRadius: 2 }}>
          <div ref={heroImgRef} style={{ position: 'absolute', inset: '-8% 0', willChange: 'transform' }}>
            <img
              src={HERO_IMAGE}
              alt="Ατμοσφαιρική λήψη — εξωτερικός χώρος"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg,rgba(28,22,17,0.5) 0%,rgba(28,22,17,0.18) 45%,rgba(28,22,17,0.42) 100%)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 26px',
              pointerEvents: 'none',
            }}
          >
            <h1
              ref={heroTitleRef}
              style={{
                margin: 0,
                color: '#F4F0EA',
                fontWeight: 300,
                fontSize: 'clamp(28px,4.4vw,62px)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textAlign: 'center',
                opacity: 0,
                transform: 'translateY(26px)',
                transition: 'opacity 1.4s cubic-bezier(.16,1,.3,1),transform 1.4s cubic-bezier(.16,1,.3,1)',
              }}
            >
              Το πορτφόλιο μας
            </h1>
          </div>
        </div>
      </section>

      <MarqueeStrip />

      <ProjectsGrid />

      <section data-screen-label="Quote" style={{ padding: '0 26px 100px' }}>
        <div
          data-reveal=""
          data-resp="quote"
          style={{ position: 'relative', aspectRatio: '21/8', minHeight: 340, overflow: 'hidden', padding: 34 }}
        >
          <img
            src={QUOTE_IMAGE}
            alt="Εξωτερική λήψη κατοικίας"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(115deg,rgba(28,22,17,0.62) 0%,rgba(28,22,17,0.1) 62%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative', color: '#F4F0EA', maxWidth: 460, pointerEvents: 'none' }}>
            <div style={{ fontSize: 'clamp(14px,1.5vw,20px)', letterSpacing: '0.05em', textTransform: 'uppercase', lineHeight: 1.5 }}>
              «Ο χώρος πρέπει να μιλάει για τον χρόνο και τον τόπο του, αλλά να αντέχει στον χρόνο.»
            </div>
            <div style={{ marginTop: 14, fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(244,240,234,0.7)' }}>
              Frank Gehry
            </div>
          </div>
          <div data-resp="qbtns" style={{ position: 'absolute', right: 34, bottom: 30, display: 'flex', gap: 10 }}>
            <a
              href="#top"
              style={{
                padding: '12px 20px',
                borderRadius: 999,
                background: '#F4F0EA',
                color: '#2B2622',
                fontSize: 9.5,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              Όλα τα έργα
            </a>
            <a
              href="#contact"
              style={{
                padding: '12px 20px',
                borderRadius: 999,
                border: '1px solid rgba(244,240,234,0.6)',
                color: '#F4F0EA',
                fontSize: 9.5,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              Κλείστε ραντεβού
            </a>
          </div>
        </div>
      </section>

      <section
        id="contact"
        data-screen-label="Contact"
        data-resp="form"
        style={{ padding: '0 26px 90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, alignItems: 'start' }}
      >
        <div>
          <h2
            data-reveal=""
            style={{ margin: '0 0 20px', fontWeight: 300, fontSize: 'clamp(22px,2.6vw,38px)', lineHeight: 1.2, textTransform: 'uppercase' }}
          >
            Ας μιλήσουμε για
            <br />
            το έργο σας
          </h2>
          <p data-reveal="" style={{ margin: '0 0 40px', maxWidth: 400, fontSize: 12, lineHeight: 1.95, color: '#7A716A' }}>
            Κάθε συνεργασία ξεκινά με μια κουβέντα. Πείτε μας λίγα λόγια για τον χώρο, το ύφος και το χρονοδιάγραμμα σας.
          </p>
          <div
            data-reveal=""
            style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: 11, letterSpacing: '0.09em', textTransform: 'uppercase', maxWidth: 400 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(74,66,59,0.2)', paddingTop: 14 }}>
              <span style={{ color: '#8A817A' }}>Email</span>
              <a href="mailto:hello@interiorstudio.gr" style={{ textTransform: 'none', letterSpacing: '0.04em' }}>
                hello@interiorstudio.gr
              </a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(74,66,59,0.2)', paddingTop: 14 }}>
              <span style={{ color: '#8A817A' }}>Instagram</span>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" style={{ textTransform: 'none', letterSpacing: '0.04em' }}>
                @interiorstudio
              </a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(74,66,59,0.2)', paddingTop: 14 }}>
              <span style={{ color: '#8A817A' }}>Ώρες</span>
              <span>Δευ — Σαβ · 10:00—19:00</span>
            </div>
          </div>
        </div>
        <div data-reveal="">
          <div style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8A817A', marginBottom: 26 }}>
            Τα στοιχεία σας
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />

      <div
        data-band=""
        data-screen-label="Closing image"
        style={{ position: 'relative', width: '100%', aspectRatio: '32/9', minHeight: 220, overflow: 'hidden', background: '#E7E2DB' }}
      >
        <img
          src={BAND_IMAGE}
          alt="Κλείσιμο — ατμοσφαιρική λήψη"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    </div>
  );
}
