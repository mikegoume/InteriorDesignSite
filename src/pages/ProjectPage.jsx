import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import Cursor from '../components/Cursor';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ComingSoon from './ComingSoon';
import { useIntroCurtain } from '../hooks/useIntroCurtain';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { useReveal } from '../hooks/useReveal';
import { useParallax } from '../hooks/useParallax';
import { PROJECTS, PROJECT_DETAILS, unsplash, STOCK_PHOTO_IDS, slugify } from '../data/projects';

export default function ProjectPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => slugify(p.title) === slug);
  const details = project && PROJECT_DETAILS[slug];

  const curtainRef = useRef(null);
  const pageRef = useRef(null);
  const heroImgRef = useRef(null);
  const heroTitleRef = useRef(null);

  useIntroCurtain(curtainRef);
  useSmoothScroll();
  useReveal(pageRef);
  useParallax(heroImgRef);

  useEffect(() => {
    if (!project) return undefined;
    const t = setTimeout(() => {
      const el = heroTitleRef.current;
      if (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    }, 600);
    return () => clearTimeout(t);
  }, [project]);

  if (!project || !details) {
    return <ComingSoon title="Project" />;
  }

  const gallery = details.gallery.map((i) => unsplash(STOCK_PHOTO_IDS[i], 1200));
  const others = PROJECTS.filter((p) => p.slot !== project.slot).slice(0, 4);

  return (
    <div ref={pageRef} data-resp="root" lang="el" style={{ width: '100%', background: '#EFEBE5', overflowX: 'clip', cursor: 'none' }}>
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
        <span style={{ fontSize: 'clamp(22px,3vw,44px)', fontWeight: 300, letterSpacing: '0.14em', color: '#2B2622' }}>interior studio</span>
      </div>

      <Cursor />
      <Header />

      <section id="top" data-resp="projhero" data-screen-label="Project hero" style={{ height: '88vh', minHeight: 560, padding: '56px 22px 22px', display: 'flex' }}>
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden', borderRadius: 2 }}>
          <div ref={heroImgRef} style={{ position: 'absolute', inset: '-8% 0', willChange: 'transform' }}>
            <img
              src={unsplash(project.photoId, 2000)}
              alt={`Κύρια φωτογραφία έργου — ${project.title}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg,rgba(28,22,17,0.42) 0%,rgba(28,22,17,0.06) 40%,rgba(28,22,17,0.68) 100%)',
              pointerEvents: 'none',
            }}
          />
          <div data-resp="herotitle" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '0 34px 78px', pointerEvents: 'none' }}>
            <h1
              ref={heroTitleRef}
              style={{
                margin: 0,
                color: '#F4F0EA',
                fontWeight: 300,
                fontSize: 'clamp(26px,3.4vw,50px)',
                letterSpacing: '0.005em',
                opacity: 0,
                transform: 'translateY(24px)',
                transition: 'opacity 1.3s cubic-bezier(.16,1,.3,1),transform 1.3s cubic-bezier(.16,1,.3,1)',
              }}
            >
              {project.title}
            </h1>
          </div>
          <div
            data-resp="metabar"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              justifyContent: 'space-between',
              gap: 20,
              padding: '16px 34px',
              borderTop: '1px solid rgba(244,240,234,0.35)',
              color: 'rgba(244,240,234,0.86)',
              fontSize: 9.5,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ flex: 1 }}>{project.title}</span>
            <span style={{ flex: 1, textAlign: 'center' }}>{project.cats}</span>
            <span style={{ flex: 1, textAlign: 'right' }}>{project.place}</span>
          </div>
        </div>
      </section>

      <section data-resp="lead" data-screen-label="Lead" style={{ padding: '78px 34px 46px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        <div />
        <div>
          <h2 data-reveal="" style={{ margin: '0 0 16px', fontWeight: 300, fontSize: 'clamp(17px,1.9vw,26px)', lineHeight: 1.4, maxWidth: 560, textWrap: 'pretty' }}>
            {details.leadTitle}
          </h2>
          <p data-reveal="" style={{ margin: 0, fontSize: 12, lineHeight: 1.95, color: '#7A716A', maxWidth: 520 }}>
            {details.leadText}
          </p>
        </div>
      </section>

      <section data-screen-label="Gallery" style={{ padding: '0 34px 26px' }}>
        <div data-resp="col1" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, alignItems: 'start' }}>
          <div data-narrow data-reveal="" style={{ width: '72%', aspectRatio: '1/1', overflow: 'hidden' }} data-card="">
            <div data-zoom="" style={{ width: '100%', height: '100%' }}>
              <img src={gallery[0]} alt={`${project.title} — λεπτομέρεια`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
          <div data-reveal="" style={{ aspectRatio: '4/3', overflow: 'hidden', marginTop: 8 }} data-card="">
            <div data-zoom="" style={{ width: '100%', height: '100%' }}>
              <img src={gallery[1]} alt={`${project.title} — χώρος υποδοχής`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      <section data-resp="gallerypair" data-screen-label="Gallery pair" style={{ padding: '60px 34px 70px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 40 }}>
        <div data-resp="col2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, maxWidth: '52%', flex: '0 0 52%' }}>
          <div data-reveal="" style={{ aspectRatio: '3/4', overflow: 'hidden' }} data-card="">
            <div data-zoom="" style={{ width: '100%', height: '100%' }}>
              <img src={gallery[2]} alt={`${project.title} — λεπτομέρεια υλικών`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
          <div data-reveal="" style={{ aspectRatio: '3/4', overflow: 'hidden' }} data-card="">
            <div data-zoom="" style={{ width: '100%', height: '100%' }}>
              <img src={gallery[3]} alt={`${project.title} — χώρος ξεκούρασης`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        </div>
        <div data-resp="col3" data-reveal="" style={{ flex: '0 0 24%', aspectRatio: '4/5', overflow: 'hidden' }} data-card="">
          <div data-zoom="" style={{ width: '100%', height: '100%' }}>
            <img src={gallery[4]} alt={`${project.title} — φινίρισμα`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        </div>
      </section>

      <section data-resp="details" data-screen-label="Project details" style={{ padding: '0 34px 90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
        <h2 data-reveal="" style={{ margin: 0, fontWeight: 300, fontSize: 'clamp(19px,2.2vw,30px)', letterSpacing: '0.005em' }}>
          Λεπτομέρειες έργου
        </h2>
        <div>
          <p data-reveal="" style={{ margin: '0 0 26px', fontSize: 12, lineHeight: 1.95, color: '#7A716A', maxWidth: 540 }}>
            {details.description}
          </p>
          <div
            data-reveal=""
            data-resp="dgrid"
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '26px 40px', borderTop: '1px solid rgba(74,66,59,0.22)', paddingTop: 26, maxWidth: 600 }}
          >
            <Stat label="Ιδιοκτήτες" value={details.owners} />
            <Stat label="Προϋπολογισμός" value={details.budget} />
            <Stat label="Υπηρεσίες" value={details.servicesText} />
            <Stat label="Επιφάνεια" value={details.area} />
            <Stat label="Τοποθεσία" value={project.place} />
          </div>
        </div>
      </section>

      <section data-screen-label="Other projects" style={{ padding: '0 34px 90px' }}>
        <h2 data-reveal="" style={{ margin: '0 0 26px', fontWeight: 300, fontSize: 'clamp(19px,2.2vw,30px)' }}>
          Άλλα έργα
        </h2>
        <div data-resp="other" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 26 }}>
          {others.map((o) => (
            <Link key={o.slot} data-phost="" to={`/project/${slugify(o.title)}`} data-reveal="" style={{ display: 'block' }}>
              <div style={{ position: 'relative', aspectRatio: '16/11', overflow: 'hidden' }} data-card="">
                <div data-zoom="" style={{ position: 'absolute', inset: 0 }}>
                  <img src={o.img} alt={o.ph} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, paddingTop: 12 }}>
                <span data-ptitle="" style={{ fontSize: 10, letterSpacing: '0.13em', textTransform: 'uppercase' }}>
                  {o.title}
                </span>
                <span data-arrow="" style={{ fontSize: 11, flexShrink: 0 }}>
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
        <Link to="/projects" data-reveal="" style={{ display: 'inline-block', marginTop: 34, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', borderBottom: '1px solid rgba(74,66,59,0.35)', paddingBottom: 6 }}>
          ← Όλα τα έργα
        </Link>
      </section>

      <Footer />
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 9.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#A39A92', marginBottom: 7 }}>{label}</div>
      <div style={{ fontSize: 12.5 }}>{value}</div>
    </div>
  );
}
