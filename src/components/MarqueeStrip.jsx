const DEFAULT_ITEMS = [
  '30+ ολοκληρωμένα έργα',
  '3 χρόνια εμπειρίας',
  'κατοικίες & επαγγελματικοί χώροι',
  '100% ικανοποιημένοι πελάτες',
];

function StatsGroup({ groupKey, items }) {
  return (
    <div style={{ display: 'flex', gap: 44, width: 'max-content', flex: 'none', paddingRight: 44 }}>
      {items.map((s, i) => (
        <span key={`${groupKey}-${i}`}>
          <span>· </span>
          {s}
        </span>
      ))}
    </div>
  );
}

export default function MarqueeStrip({ items = DEFAULT_ITEMS, duration = 38, borderTop = false }) {
  return (
    <div
      style={{
        borderTop: borderTop ? '1px solid rgba(74,66,59,0.18)' : undefined,
        borderBottom: '1px solid rgba(74,66,59,0.18)',
        overflow: 'hidden',
        padding: '15px 0',
      }}
    >
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `mq ${duration}s linear infinite`,
          fontSize: 10.5,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          color: '#6E655E',
        }}
      >
        <StatsGroup groupKey="a" items={items} />
        <StatsGroup groupKey="b" items={items} />
      </div>
    </div>
  );
}
