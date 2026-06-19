import { useEffect, useRef } from 'react';

function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const STARS = Array.from({ length: 120 }, () => ({
      x: Math.random(), y: Math.random(),
      r: Math.random() * 1.5 + 0.3,
      speed: Math.random() * 0.0002 + 0.00005,
      opacity: Math.random() * 0.6 + 0.2,
    }));

    const CIRCUITS = Array.from({ length: 18 }, () => ({
      x: Math.random(), y: Math.random(),
      len: Math.random() * 0.08 + 0.02,
      dir: Math.floor(Math.random() * 4),
      opacity: Math.random() * 0.15 + 0.05,
    }));

    let t = 0;
    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      t += 1;

      STARS.forEach((s) => {
        const flicker = Math.sin(t * s.speed * 200 + s.x * 100) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${s.opacity * flicker})`;
        ctx.fill();
      });

      CIRCUITS.forEach((c) => {
        ctx.strokeStyle = `rgba(0, 212, 255, ${c.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        const x = c.x * W;
        const y = c.y * H;
        const len = c.len * Math.min(W, H);
        if (c.dir === 0) { ctx.moveTo(x, y); ctx.lineTo(x + len, y); }
        if (c.dir === 1) { ctx.moveTo(x, y); ctx.lineTo(x, y + len); }
        if (c.dir === 2) {
          ctx.moveTo(x, y); ctx.lineTo(x + len * 0.5, y);
          ctx.moveTo(x + len * 0.5, y); ctx.lineTo(x + len * 0.5, y + len * 0.5);
        }
        if (c.dir === 3) {
          ctx.moveTo(x, y + len * 0.5); ctx.lineTo(x + len * 0.5, y + len * 0.5);
          ctx.moveTo(x + len * 0.5, y + len * 0.5); ctx.lineTo(x + len * 0.5, y);
        }
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${c.opacity * 2})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    />
  );
}

export default StarField;
