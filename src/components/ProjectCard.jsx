import { Link } from 'react-router-dom';
import { slugify } from '../data/projects';

export default function ProjectCard({ project, hidden, gone, delay }) {
  const className = [hidden ? 'out' : '', gone ? 'gone' : ''].filter(Boolean).join(' ');

  return (
    <Link
      data-pcard=""
      data-phost=""
      data-cat={project.cat}
      to={`/project/${slugify(project.title)}`}
      className={className}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div data-reveal="" data-card="" style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
        <div data-zoom="" style={{ position: 'absolute', inset: 0 }}>
          <img
            src={project.img}
            alt={project.ph}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, paddingTop: 14 }}>
        <div>
          <div data-ptitle="" style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            {project.title}
          </div>
          <div style={{ marginTop: 7, fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#A39A92', lineHeight: 1.7 }}>
            {project.cats}
            <br />
            {project.place}
          </div>
        </div>
        <span
          style={{
            flex: 'none',
            width: 30,
            height: 30,
            border: '1px solid rgba(74,66,59,0.3)',
            borderRadius: 999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <span data-arrow="" style={{ fontSize: 11, lineHeight: 1, display: 'block' }}>
            ↗
          </span>
        </span>
      </div>
    </Link>
  );
}
