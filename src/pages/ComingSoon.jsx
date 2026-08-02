import { Link, useParams } from 'react-router-dom';

export default function ComingSoon({ title }) {
  const { slug } = useParams();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        background: '#EFEBE5',
        color: '#4A423B',
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 300,
        textAlign: 'center',
        padding: 26,
      }}
    >
      <span style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#8A817A' }}>
        interior studio
      </span>
      <h1 style={{ margin: 0, fontSize: 'clamp(22px,3vw,34px)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        {slug ? decodeURIComponent(slug).replace(/-/g, ' ') : title}
      </h1>
      <p style={{ margin: 0, maxWidth: 380, fontSize: 12, lineHeight: 1.8, color: '#7A716A' }}>
        Αυτή η σελίδα είναι υπό κατασκευή.
      </p>
      <Link
        to="/projects"
        style={{
          marginTop: 12,
          padding: '12px 22px',
          borderRadius: 999,
          border: '1px solid rgba(74,66,59,0.3)',
          fontSize: 9.5,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
        }}
      >
        ← Πίσω στα Projects
      </Link>
    </div>
  );
}
