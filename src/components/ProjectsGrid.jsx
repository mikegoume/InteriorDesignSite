import { useEffect, useRef, useState } from 'react';
import { FILTERS, PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectsGrid() {
  const [filter, setFilter] = useState('all');
  const [gone, setGone] = useState(() => new Set());
  const firstRef = useRef(true);
  const timersRef = useRef([]);

  useEffect(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    const shownIds = new Set(PROJECTS.filter((p) => filter === 'all' || p.cat === filter).map((p) => p.slug));

    if (firstRef.current) {
      firstRef.current = false;
      setGone(new Set(PROJECTS.filter((p) => !shownIds.has(p.slug)).map((p) => p.slug)));
      return;
    }

    setGone((prev) => {
      const next = new Set(prev);
      shownIds.forEach((id) => next.delete(id));
      return next;
    });

    PROJECTS.forEach((p) => {
      if (!shownIds.has(p.slug)) {
        const t = setTimeout(() => {
          setGone((prev) => new Set(prev).add(p.slug));
        }, 420);
        timersRef.current.push(t);
      }
    });

    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, [filter]);

  let shownIndex = 0;

  return (
    <section data-screen-label="Projects grid" style={{ padding: '90px 26px 90px' }}>
      <div style={{ textAlign: 'center', marginBottom: 38 }}>
        <h2
          data-reveal=""
          style={{ margin: '0 0 16px', fontWeight: 300, fontSize: 'clamp(22px,2.4vw,36px)', letterSpacing: '0.03em', textTransform: 'uppercase' }}
        >
          Έργα που ορίζουν τον χώρο
        </h2>
        <p
          data-reveal=""
          style={{ margin: '0 auto', maxWidth: 430, fontSize: 11, lineHeight: 1.9, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}
        >
          Δείτε το πορτφόλιο μας — μελέτες με ακρίβεια, σκοπό και προσοχή στη λεπτομέρεια.
        </p>
      </div>

      <div data-reveal="" style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
        <div style={{ display: 'flex', gap: 6, padding: 5, border: '1px solid rgba(74,66,59,0.18)', borderRadius: 999 }}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              data-filter=""
              className={filter === f.id ? 'on' : ''}
              onClick={() => setFilter(f.id)}
              style={{
                appearance: 'none',
                border: 'none',
                padding: '9px 18px',
                borderRadius: 999,
                fontSize: 9.5,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                transition: 'background .5s cubic-bezier(.16,1,.3,1),color .4s ease',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div data-resp="pgrid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '26px 26px' }}>
        {PROJECTS.map((p) => {
          const visible = filter === 'all' || p.cat === filter;
          const delay = visible ? (shownIndex++ % 4) * 70 : 0;
          return <ProjectCard key={p.slug} project={p} hidden={!visible} gone={gone.has(p.slug)} delay={delay} />;
        })}
      </div>
    </section>
  );
}
