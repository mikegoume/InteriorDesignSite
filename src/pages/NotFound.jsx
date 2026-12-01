import { Link } from 'react-router-dom';
import { BRAND } from '../data/brand';

// 404 for unknown URLs (and unknown /project/:slug). Every link inside the site points
// at a real page, so visitors only land here from a mistyped or outdated URL.
export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        background: 'var(--bg)',
        color: 'var(--ink)',
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 300,
        textAlign: 'center',
        padding: 26,
      }}
    >
      <span style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--label)' }}>{BRAND.name}</span>
      <h1 style={{ margin: 0, fontSize: 'clamp(22px,3vw,34px)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
        Η σελίδα δεν βρέθηκε
      </h1>
      <p style={{ margin: 0, maxWidth: 380, fontSize: 12, lineHeight: 1.8, color: 'var(--ink-soft)' }}>
        Ο σύνδεσμος που ακολουθήσατε δεν αντιστοιχεί σε κάποια σελίδα.
      </p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 12 }}>
        {[
          ['/', 'Αρχική'],
          ['/projects', 'Όλα τα έργα'],
        ].map(([to, label]) => (
          <Link
            key={to}
            to={to}
            style={{
              padding: '12px 22px',
              borderRadius: 999,
              border: '1px solid rgba(74,66,59,0.3)',
              fontSize: 9.5,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
