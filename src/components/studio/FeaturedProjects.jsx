import { Link } from 'react-router-dom';
import { FEATURED_PROJECTS } from '../../data/studio';

export default function FeaturedProjects() {
  return (
    <section id="projects" data-screen-label="Featured projects" style={{ padding: '110px 26px 90px' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <h2 data-reveal="" style={{ margin: '0 0 16px', fontWeight: 300, fontSize: 'clamp(24px,2.6vw,40px)', letterSpacing: '0.01em', textTransform: 'uppercase' }}>
          Επιλεγμένα έργα
        </h2>
        <p data-reveal="" style={{ margin: '0 auto', maxWidth: 380, fontSize: 11, lineHeight: 1.9, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
          Μια επιλογή από χώρους που σχεδιάσαμε και υλοποιήσαμε.
        </p>
      </div>

      <div data-resp="spgrid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 28, alignItems: 'start' }}>
        {FEATURED_PROJECTS.map((p, i) => (
          <Link
            key={p.slug}
            to={`/project/${p.slug}`}
            data-reveal=""
            data-phost=""
            data-resp={i === 1 ? 'poff' : undefined}
            style={{ display: 'block', ...(i === 1 ? { paddingTop: 70 } : null) }}
          >
            <div data-card="" style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
              <div data-zoom="" style={{ position: 'absolute', inset: 0 }}>
                <img src={p.img} alt={p.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 16 }}>
              <div>
                <div data-ptitle="" style={{ fontSize: 11.5, letterSpacing: '0.11em', textTransform: 'uppercase', marginBottom: 9 }}>
                  {p.title}
                </div>
                <div style={{ fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--label)', lineHeight: 1.7 }}>
                  {p.cats}
                  <br />
                  {p.place}
                </div>
              </div>
              <span
                style={{
                  flexShrink: 0,
                  width: 30,
                  height: 30,
                  border: '1px solid rgba(74,66,59,0.4)',
                  borderRadius: 999,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 11,
                  overflow: 'hidden',
                }}
              >
                <span data-arrow="" style={{ display: 'block' }}>
                  ↗
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div data-reveal="" style={{ textAlign: 'center', marginTop: 64 }}>
        <Link to="/projects" style={{ fontSize: 10.5, letterSpacing: '0.16em', textTransform: 'uppercase', borderBottom: '1px solid rgba(74,66,59,0.35)', paddingBottom: 6 }}>
          Δείτε περισσότερα έργα
        </Link>
      </div>
    </section>
  );
}
