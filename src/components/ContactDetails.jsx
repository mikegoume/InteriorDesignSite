import { BRAND } from '../data/brand';

const rowStyle = { display: 'flex', justifyContent: 'space-between', gap: 16, borderTop: '1px solid rgba(74,66,59,0.2)', paddingTop: 14 };
const valueStyle = { textTransform: 'none', letterSpacing: '0.04em', textAlign: 'right' };

// Email / phone / social / hours list shown beside the contact form — all from brand.js.
export default function ContactDetails() {
  return (
    <div
      data-reveal=""
      style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: 11, letterSpacing: '0.09em', textTransform: 'uppercase', maxWidth: 400 }}
    >
      <div style={rowStyle}>
        <span style={{ color: 'var(--label)' }}>Email</span>
        <a href={`mailto:${BRAND.email}`} style={valueStyle}>
          {BRAND.email}
        </a>
      </div>
      {BRAND.phone && (
        <div style={rowStyle}>
          <span style={{ color: 'var(--label)' }}>Τηλέφωνο</span>
          <a href={`tel:${BRAND.phoneHref}`} style={valueStyle}>
            {BRAND.phone}
          </a>
        </div>
      )}
      {BRAND.social.map((s) => (
        <div key={s.label} style={rowStyle}>
          <span style={{ color: 'var(--label)' }}>{s.label}</span>
          <a href={s.url} target="_blank" rel="noreferrer" style={valueStyle}>
            {s.handle}
          </a>
        </div>
      ))}
      <div style={rowStyle}>
        <span style={{ color: 'var(--label)' }}>Ώρες</span>
        <span>{BRAND.hours}</span>
      </div>
    </div>
  );
}
