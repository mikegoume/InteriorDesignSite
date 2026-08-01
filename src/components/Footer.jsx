import { Link, useLocation } from 'react-router-dom';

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
  const hasContact = pathname === '/' || pathname === '/studio';
  const onStudio = pathname === '/studio';

  return (
    <footer style={{ background: '#E7E2DB', padding: '80px 26px 0' }}>
      <div
        data-resp="fgrid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
          gap: 40,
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
              to="/studio#contact"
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
          <span style={{ color: '#8A817A' }}>Σελίδες</span>
          <Link to="/studio">Αρχική</Link>
          <Link to="/studio">Studio</Link>
          <Link to="/">Projects</Link>
          {onStudio ? <a href="#services">Υπηρεσίες</a> : <Link to="/studio#services">Υπηρεσίες</Link>}
        </div>
        <div style={colStyle}>
          <span style={{ color: '#8A817A' }}>Υπηρεσίες</span>
          <span>Πρόταση διακόσμησης</span>
          <span>Διακόσμηση σαλονιού</span>
          <span>Διακόσμηση δωματίου</span>
        </div>
        <div style={colStyle}>
          <span style={{ color: '#8A817A' }}>Επικοινωνία</span>
          <a href="mailto:hello@interiorstudio.gr" style={{ textTransform: 'none', letterSpacing: '0.04em' }}>
            hello@interiorstudio.gr
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid rgba(74,66,59,0.2)',
          padding: '18px 0',
          fontSize: 9.5,
          letterSpacing: '0.13em',
          textTransform: 'uppercase',
          color: '#8A817A',
        }}
      >
        <span>©2026 interior studio</span>
        <span>Interior design studio</span>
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
            color: '#2B2622',
            lineHeight: 0.9,
          }}
        >
          {[0, 1].map((g) => (
            <div key={g} style={{ display: 'flex', gap: 46, width: 'max-content', flex: 'none', paddingRight: 46 }}>
              <span>interior studio</span>
              <span>·</span>
              <span>interior studio</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
