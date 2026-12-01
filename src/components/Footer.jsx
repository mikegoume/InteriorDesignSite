import { Link, useLocation } from 'react-router-dom';
import { STUDIO_BAND_IMAGE } from '../data/studio';
import { BRAND } from '../data/brand';

const colStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  fontSize: 10,
  letterSpacing: '0.13em',
  textTransform: 'uppercase',
};

export default function Footer() {
  const { pathname } = useLocation();
  const hasContact = pathname === '/' || pathname === '/projects';
  const onStudio = pathname === '/';

  return (
    <footer style={{ background: 'var(--surface)', margin: '80px 26px 26px', borderRadius: 20, overflow:'hidden' }}>
      <div
        data-resp="fgrid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
          gap: 40,
          padding: 26,
          paddingBottom: 60,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 'clamp(15px,1.5vw,21px)',
              lineHeight: 1.5,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              maxWidth: 420,
            }}
          >
            Δεχόμαστε νέα έργα και συνεργασίες που δημιουργούν χώρους με νόημα.
          </div>
          {hasContact ? (
            <a
              href="#contact"
              style={{
                display: 'inline-block',
                marginTop: 26,
                fontSize: 10,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                borderBottom: '1px solid rgba(74,66,59,0.35)',
                paddingBottom: 6,
              }}
            >
              Ας ξεκινήσουμε
            </a>
          ) : (
            <Link
              to="/#contact"
              style={{
                display: 'inline-block',
                marginTop: 26,
                fontSize: 10,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                borderBottom: '1px solid rgba(74,66,59,0.35)',
                paddingBottom: 6,
              }}
            >
              Ας ξεκινήσουμε
            </Link>
          )}
        </div>
        <div style={colStyle}>
          <span style={{ color: 'var(--label)' }}>Σελίδες</span>
          <Link to="/">Αρχική</Link>
          <Link to="/">Studio</Link>
          <Link to="/projects">Projects</Link>
          {onStudio ? <a href="#services">Υπηρεσίες</a> : <Link to="/#services">Υπηρεσίες</Link>}
        </div>
        <div style={colStyle}>
          <span style={{ color: 'var(--label)' }}>Υπηρεσίες</span>
          <span>Πρόταση διακόσμησης</span>
          <span>Διακόσμηση σαλονιού</span>
          <span>Διακόσμηση δωματίου</span>
        </div>
        <div style={colStyle}>
          <span style={{ color: 'var(--label)' }}>Επικοινωνία</span>
          <a href={`mailto:${BRAND.email}`} style={{ textTransform: 'none', letterSpacing: '0.04em' }}>
            {BRAND.email}
          </a>
          {BRAND.phone && (
            <a href={`tel:${BRAND.phoneHref}`} style={{ letterSpacing: '0.04em' }}>
              {BRAND.phone}
            </a>
          )}
          {BRAND.social.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(74,66,59,0.2)',
          padding: '18px 26px',
          fontSize: 9.5,
          letterSpacing: '0.13em',
          textTransform: 'uppercase',
          color: 'var(--label)',
        }}
      >
        <span>©2026 {BRAND.name}</span>
        <span>
          {BRAND.tagline} · {BRAND.city}, {BRAND.region}
        </span>
      </div>

      <div style={{ overflow: 'hidden', padding: '26px 0 10px' }}>
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            animation: 'mq 26s linear infinite',
            whiteSpace: 'nowrap',
            fontSize: 'clamp(58px,10vw,150px)',
            fontWeight: 300,
            letterSpacing: '-0.02em',
            color: 'var(--ink-deep)',
            lineHeight: 0.9,
          }}
        >
          {[0, 1].map((g) => (
            <div key={g} style={{ display: 'flex', gap: 46, width: 'max-content', flex: 'none', paddingRight: 46 }}>
              <span>{BRAND.name}</span>
              <span>·</span>
              <span>{BRAND.name}</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
        <div
          data-band=""
          data-screen-label="Closing image"
          style={{ position: 'relative', width: '100%', aspectRatio: '32/9', minHeight: 220, overflow: 'hidden', background: 'var(--surface)' }}
        >
          <img src={STUDIO_BAND_IMAGE} alt="Κλείσιμο — ατμοσφαιρική λήψη" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
    </footer>
  );
}
