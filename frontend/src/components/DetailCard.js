import { T } from './tokens';

function DetailCard({ icon, label, value }) {
  return (
    <div
      style={{
        background: T.navyMid,
        border: '1px solid rgba(0,212,255,0.15)',
        borderRadius: 16,
        padding: '24px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        transition: 'border-color 0.2s, transform 0.2s',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(0,212,255,0.45)';
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(0,212,255,0.15)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ fontSize: 28 }}>{icon}</div>
      <div style={{ color: T.gray, fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ color: T.white, fontSize: 16, fontWeight: 700, textAlign: 'center' }}>{value}</div>
    </div>
  );
}

export default DetailCard;
