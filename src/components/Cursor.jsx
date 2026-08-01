import { useRef } from 'react';
import { useCustomCursor } from '../hooks/useCustomCursor';

export default function Cursor({ torchRef }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  useCustomCursor(ringRef, dotRef, torchRef);

  return (
    <>
      <div
        id="cursorRing"
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 34,
          height: 34,
          margin: '-17px 0 0 -17px',
          border: '1px solid rgba(255,255,255,0.8)',
          borderRadius: 999,
          zIndex: 190,
          pointerEvents: 'none',
          opacity: 0,
          transition:
            'opacity .3s ease,width .35s cubic-bezier(.16,1,.3,1),height .35s cubic-bezier(.16,1,.3,1),margin .35s cubic-bezier(.16,1,.3,1),background .3s ease',
          mixBlendMode: 'difference',
        }}
      />
      <div
        id="cursorDot"
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          margin: '-2.5px 0 0 -2.5px',
          background: '#fff',
          borderRadius: 999,
          zIndex: 191,
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity .3s ease',
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}
