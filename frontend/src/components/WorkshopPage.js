import { T } from './tokens';
import StarField from './StarField';
import Navbar from './Navbar';
import DetailCard from './DetailCard';
import FAQItem from './FAQItem';
import RegistrationForm from './RegistrationForm';

const DETAILS = [
  { icon: '👦', label: 'Age Group',  value: '8–14 Years' },
  { icon: '📅', label: 'Duration',   value: '4 Weeks' },
  { icon: '💻', label: 'Mode',       value: 'Online (Live)' },
  { icon: '💰', label: 'Fee',        value: '₹2,999' },
  { icon: '🚀', label: 'Start Date', value: '15 July 2026' },
];

const OUTCOMES = [
  'Build and program a real robot using age-appropriate hardware kits',
  'Understand fundamental AI concepts: machine learning, pattern recognition, and neural networks',
  'Develop computational thinking and structured problem-solving skills',
  'Create a final project — an AI-powered mini robot — to present to peers and family',
  'Gain confidence in STEM through guided challenges, quizzes, and team activities',
  'Receive a GEMA Certificate of Completion recognized by partner schools',
];

const FAQS = [
  {
    q: 'Does my child need any prior coding or robotics experience?',
    a: 'No prior experience is required. The curriculum is designed from the ground up for beginners aged 8–14. Our instructors introduce every concept with simple analogies before progressing to more complex ideas.',
  },
  {
    q: 'What equipment or software will my child need at home?',
    a: 'A laptop or desktop with a stable internet connection is sufficient. All required software is browser-based and free. A hardware kit for the robotics module will be couriered to your address before the workshop begins (included in the fee).',
  },
  {
    q: 'What is the refund policy if my child cannot attend?',
    a: 'A full refund is available if cancellation is made at least 7 days before the start date. Cancellations within 7 days will receive a 50% refund or a free transfer to the next available batch.',
  },
  {
    q: 'Will classes be recorded for children who miss a session?',
    a: 'Yes. All live sessions are recorded and made available within 24 hours via the student portal. Access to recordings is retained for 90 days after the workshop ends.',
  },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

function WorkshopPage() {
  return (
    <div style={{ background: T.navy, color: T.white, fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: '100vh' }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin   { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse  { 0%,100%{ box-shadow:0 0 0 0 rgba(0,212,255,0.4); } 50%{ box-shadow:0 0 0 10px rgba(0,212,255,0); } }
        input::placeholder { color: rgba(138,155,190,0.5); }
        @media (max-width: 640px) {
          .hero-title   { font-size: 32px !important; }
          .details-grid { grid-template-columns: repeat(2,1fr) !important; }
          .outcomes-grid{ grid-template-columns: 1fr !important; }
          .form-layout  { flex-direction: column !important; }
          .form-card    { max-width: 100% !important; }
        }
      `}</style>

      <Navbar onEnrollClick={() => scrollTo('register')} />

      {/* ── HERO ── */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <StarField />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,212,255,0.07) 0%, transparent 70%)' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '120px 24px 80px', position: 'relative', zIndex: 1, width: '100%' }}>
          <div style={{ animation: 'fadeUp 0.8s ease both' }}>
            <span style={{
              display: 'inline-block', background: 'rgba(0,212,255,0.12)',
              border: '1px solid rgba(0,212,255,0.35)', color: '#00D4FF',
              fontSize: 11, fontWeight: 700, letterSpacing: '0.12em',
              textTransform: 'uppercase', padding: '4px 14px', borderRadius: 100, marginBottom: 20,
            }}>Summer 2026 · Online Workshop</span>

            <h1 className="hero-title" style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 24, maxWidth: 680 }}>
              AI & Robotics<br />
              <span style={{ color: T.cyan }}>Summer Workshop</span>
            </h1>
            <p style={{ color: T.gray, fontSize: 18, lineHeight: 1.8, maxWidth: 520, marginBottom: 40 }}>
              Four weeks of hands-on learning where curious minds aged 8–14 build real robots, discover artificial intelligence, and gain skills that matter for the future.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <button onClick={() => scrollTo('register')} style={{
                background: `linear-gradient(135deg, ${T.cyan}, ${T.cyanDim})`,
                color: T.navy, border: 'none', borderRadius: 12,
                padding: '16px 36px', fontSize: 16, fontWeight: 800,
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
                Enroll Now — ₹2,999
              </button>
              <button onClick={() => scrollTo('details')} style={{
                background: 'transparent', color: T.white,
                border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 12,
                padding: '16px 28px', fontSize: 15, fontWeight: 600,
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
                Learn More ↓
              </button>
            </div>
          </div>
          <div style={{ marginTop: 80, display: 'flex', gap: 40, flexWrap: 'wrap', borderTop: '1px solid rgba(0,212,255,0.1)', paddingTop: 32 }}>
            {[['500+','Kids Trained'],['4.9★','Parent Rating'],['100%','Live Sessions'],['15 Jul','Next Batch']].map(([n,l]) => (
              <div key={l}>
                <div style={{ color: T.cyan, fontSize: 22, fontWeight: 800 }}>{n}</div>
                <div style={{ color: T.gray, fontSize: 12, marginTop: 2, fontWeight: 500 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DETAILS ── */}
      <section id="details" style={{ padding: '80px 24px', background: T.navyMid }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ color: T.cyan, fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>Workshop Details</p>
          <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 48 }}>Everything you need to know</h2>
          <div className="details-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }}>
            {DETAILS.map(d => <DetailCard key={d.label} {...d} />)}
          </div>
        </div>
      </section>

      {/* ── OUTCOMES ── */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ color: T.cyan, fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>What Your Child Will Learn</p>
          <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 48 }}>Learning Outcomes</h2>
          <div className="outcomes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }}>
            {OUTCOMES.map((o, i) => (
              <div key={i} style={{
                background: T.navyMid, border: '1px solid rgba(0,212,255,0.1)',
                borderRadius: 14, padding: '20px 24px', display: 'flex', gap: 16, alignItems: 'flex-start',
              }}>
                <div style={{
                  flexShrink: 0, width: 32, height: 32, borderRadius: 8,
                  background: 'rgba(0,212,255,0.12)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: T.cyan, fontWeight: 800, fontSize: 13,
                }}>{String(i+1).padStart(2,'0')}</div>
                <p style={{ color: T.white, fontSize: 14, lineHeight: 1.7, margin: 0 }}>{o}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: '80px 24px', background: T.navyMid }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ color: T.cyan, fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>FAQ</p>
          <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 40 }}>Common Questions</h2>
          {FAQS.map((f, i) => <FAQItem key={i} {...f} />)}
        </div>
      </section>

      {/* ── REGISTER ── */}
      <section id="register" style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div className="form-layout" style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <p style={{ color: T.cyan, fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 }}>Limited Seats</p>
              <h2 style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 20 }}>Reserve Your Child's Spot</h2>
              <p style={{ color: T.gray, fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
                Enrolment closes once the batch fills up. Complete this form and our team will reach out within 24 hours with payment and onboarding details.
              </p>
              {[['🗓','Workshop starts 15 July 2026'],['📦','Hardware kit delivered to your door'],['🎓','Certificate on successful completion'],['↩️','Hassle-free refund within 7 days']].map(([ic,txt]) => (
                <div key={txt} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
                  <span style={{ fontSize: 18 }}>{ic}</span>
                  <span style={{ color: T.gray, fontSize: 14 }}>{txt}</span>
                </div>
              ))}
            </div>
            <div className="form-card" style={{ flex: 1, maxWidth: 480, width: '100%', background: T.navyMid, borderRadius: 20, padding: '32px 28px', border: '1px solid rgba(0,212,255,0.15)' }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Registration Form</h3>
              <RegistrationForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: T.navyMid, borderTop: '1px solid rgba(0,212,255,0.1)', padding: '32px 24px', textAlign: 'center' }}>
        <p style={{ color: T.gray, fontSize: 13 }}>© 2026 GEMA Education Technology Private Limited · All rights reserved</p>
        <p style={{ color: 'rgba(138,155,190,0.4)', fontSize: 11, marginTop: 8 }}>AI & Robotics Summer Workshop · 15 July 2026</p>
      </footer>
    </div>
  );
}

export default WorkshopPage;
