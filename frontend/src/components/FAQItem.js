import { useState } from 'react';
import { T } from './tokens';

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ borderBottom: '1px solid rgba(0,212,255,0.12)', overflow: 'hidden' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', background: 'none', border: 'none',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '20px 0', cursor: 'pointer', gap: 16, textAlign: 'left',
        }}
      >
        <span style={{ color: T.white, fontWeight: 600, fontSize: 15, lineHeight: 1.5 }}>{q}</span>
        <span style={{
          color: T.cyan, fontSize: 20, fontWeight: 300,
          transform: open ? 'rotate(45deg)' : 'rotate(0)',
          transition: 'transform 0.2s', flexShrink: 0,
        }}>+</span>
      </button>
      <div style={{ maxHeight: open ? 300 : 0, overflow: 'hidden', transition: 'max-height 0.3s ease' }}>
        <p style={{ color: T.gray, fontSize: 14, lineHeight: 1.8, paddingBottom: 20, margin: 0 }}>{a}</p>
      </div>
    </div>
  );
}

export default FAQItem;
