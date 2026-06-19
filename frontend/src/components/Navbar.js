import { useState, useEffect } from 'react';
import { T } from './tokens';

function Navbar({ onEnrollClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(10,15,46,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,212,255,0.1)' : 'none',
      transition: 'all 0.3s',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${T.cyan}, ${T.cyanDim})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🤖</div>
          <span style={{ fontWeight: 800, fontSize: 15, color: T.white, letterSpacing: '-0.02em' }}>
            GEMA<span style={{ color: T.cyan }}> Ed</span>
          </span>
        </div>
        <button onClick={onEnrollClick} style={{
          background: `linear-gradient(135deg, ${T.cyan}, ${T.cyanDim})`,
          color: T.navy, border: 'none', borderRadius: 8,
          padding: '9px 20px', fontSize: 13, fontWeight: 800,
          cursor: 'pointer', fontFamily: 'inherit',
          animation: 'pulse 2.5s infinite',
        }}>
          Enroll Now
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
