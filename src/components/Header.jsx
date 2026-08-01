import { Link, useLocation } from 'react-router-dom';

const ctaStyle = {
  padding: '9px 16px',
  border: '1px solid rgba(242,238,232,0.55)',
  borderRadius: 999,
  fontSize: 9,
  letterSpacing: '0.16em',
};

export default function Header() {
  const { pathname } = useLocation();
  const hasContact = pathname === '/' || pathname === '/studio';
  const onStudio = pathname === '/studio';

  return (
    <header
      data-resp="hdr"
      style={{
        position: 'fixed',
        top: 14,
        left: 0,
        right: 0,
        zIndex: 80,
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'center',
        padding: '0 26px',
        fontSize: 10,
        letterSpacing: '0.13em',
        textTransform: 'uppercase',
        color: '#F2EEE8',
        mixBlendMode: 'difference',
      }}
    >
      <nav data-resp="hdrnav" style={{ display: 'flex', gap: 22 }}>
        <Link to="/studio">Studio</Link>
        <Link to="/">Projects</Link>
        {onStudio ? <a href="#services">Υπηρεσίες</a> : <Link to="/studio#services">Υπηρεσίες</Link>}
      </nav>
      <Link to="/studio" style={{ fontSize: 12, letterSpacing: '0.16em' }}>
        interior studio
      </Link>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        {hasContact ? (
          <a href="#contact" style={ctaStyle}>
            Επικοινωνία
          </a>
        ) : (
          <Link to="/studio#contact" style={ctaStyle}>
            Επικοινωνία
          </Link>
        )}
      </div>
    </header>
  );
}
