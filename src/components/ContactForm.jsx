import { useState } from 'react';
import { BRAND, IS_DEMO } from '../data/brand';

const fieldStyle = {
  border: 'none',
  borderBottom: '1px solid rgba(74,66,59,0.28)',
  background: 'transparent',
  padding: '9px 0',
  fontSize: 13,
  color: 'var(--ink-strong)',
  outline: 'none',
};

const labelStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  fontSize: 9.5,
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
  color: 'var(--label)',
};

const DEFAULT_FIELDS = [
  { key: 'name', label: 'Ονοματεπώνυμο', type: 'text' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'phone', label: 'Τηλέφωνο', type: 'tel' },
  { key: 'ptype', label: 'Τύπος χώρου', type: 'text' },
];

export default function ContactForm({ fields = DEFAULT_FIELDS }) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      fields.filter((f) => f.type !== 'heading').map((f) => [f.key, f.type === 'select' ? f.options[0] : ''])
    )
  );
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setSent(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {fields.map((f) =>
        f.type === 'heading' ? (
          <div
            key={f.key}
            style={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--label)', margin: '22px 0 4px' }}
          >
            {f.label}
          </div>
        ) : (
          <label key={f.key} style={labelStyle}>
            {f.label}
            {f.type === 'select' ? (
              <select value={values[f.key]} onChange={set(f.key)} style={fieldStyle}>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea rows={3} value={values[f.key]} onChange={set(f.key)} style={{ ...fieldStyle, resize: 'none' }} />
            ) : (
              <input type={f.type} value={values[f.key]} onChange={set(f.key)} style={fieldStyle} />
            )}
          </label>
        )
      )}
      <button
        onClick={() => setSent(true)}
        style={{
          marginTop: 10,
          appearance: 'none',
          border: 'none',
          background: 'var(--ink-strong)',
          color: 'var(--cream)',
          padding: 16,
          borderRadius: 2,
          fontSize: 9.5,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          transition: 'background .4s ease',
        }}
      >
        {sent ? (IS_DEMO ? 'Demo — δεν εστάλη' : 'Εστάλη ✓') : 'Αποστολή'}
      </button>
      <div role="status" aria-live="polite">
        {sent && IS_DEMO && (
          <p style={{ margin: 0, fontSize: 11, lineHeight: 1.8, color: 'var(--ink-soft)' }}>{BRAND.demo.formNote}</p>
        )}
      </div>
    </div>
  );
}
