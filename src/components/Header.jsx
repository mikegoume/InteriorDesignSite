import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND } from '../data/brand';

const ctaStyle = {
  padding: '9px 16px',
  border: '1px solid rgba(242,238,232,0.55)',
  borderRadius: 999,
  fontSize: 9,
  letterSpacing: '0.16em',
};

const burgerBarStyle = {
  display: 'block',
  height: 1,
  width: '100%',
  background: 'currentColor',
};

const drawerLinkStyle = {
  fontSize: 13,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
};

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const hasContact = pathname === '/' || pathname === '/projects';
  const onStudio = pathname === '/';
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        data-resp="hdr"
        style={{
          position: 'absolute',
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
          <Link to="/">Studio</Link>
          <Link to="/projects">Projects</Link>
          {onStudio ? <a href="#services">Υπηρεσίες</a> : <Link to="/#services">Υπηρεσίες</Link>}
        </nav>
        <Link to="/" style={{ fontSize: 12, letterSpacing: '0.16em' }}>
          {BRAND.name}
        </Link>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <span data-resp="hdrcta">
            {hasContact ? (
              <a href="#contact" style={ctaStyle}>
                Επικοινωνία
              </a>
            ) : (
              <Link to="/#contact" style={ctaStyle}>
                Επικοινωνία
              </Link>
            )}
          </span>
          <button
            type="button"
            data-resp="hdrburger"
            aria-label="Άνοιγμα μενού"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            style={{
              display: 'none',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 5,
              width: 22,
              background: 'none',
              border: 'none',
              padding: 0,
              color: 'inherit',
            }}
          >
            <span style={burgerBarStyle} />
            <span style={burgerBarStyle} />
          </button>
        </div>
      </header>

      <div
        data-resp="hdroverlay"
        data-open={open}
        onClick={close}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 140,
          background: 'rgba(20,16,12,0.45)',
        }}
      />
      <nav
        data-resp="hdrdrawer"
        data-open={open}
        aria-hidden={!open}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 150,
          width: 'min(78vw, 320px)',
          background: 'var(--bg)',
          color: 'var(--ink-deep)',
          padding: '90px 30px 40px',
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
        }}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Κλείσιμο μενού"
          style={{
            position: 'absolute',
            top: 30,
            right: 26,
            width: 22,
            height: 22,
            background: 'none',
            border: 'none',
            padding: 0,
            color: 'inherit',
          }}
        >
          <span style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: 1, background: 'currentColor', transform: 'rotate(45deg)' }} />
          <span style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: 1, background: 'currentColor', transform: 'rotate(-45deg)' }} />
        </button>
        <Link to="/" onClick={close} style={drawerLinkStyle}>
          Studio
        </Link>
        <Link to="/projects" onClick={close} style={drawerLinkStyle}>
          Projects
        </Link>
        {onStudio ? (
          <a href="#services" onClick={close} style={drawerLinkStyle}>
            Υπηρεσίες
          </a>
        ) : (
          <Link to="/#services" onClick={close} style={drawerLinkStyle}>
            Υπηρεσίες
          </Link>
        )}
        {hasContact ? (
          <a href="#contact" onClick={close} style={drawerLinkStyle}>
            Επικοινωνία
          </a>
        ) : (
          <Link to="/#contact" onClick={close} style={drawerLinkStyle}>
            Επικοινωνία
          </Link>
        )}
      </nav>
    </>
  );
}
