import { useState } from 'react';
import { T } from './tokens';

const validate = ({ name, email, phone }) => {
  const errors = {};
  if (!name.trim() || name.trim().length < 2)
    errors.name = 'Please enter your full name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Please enter a valid email address.';
  if (!/^[6-9]\d{9}$/.test(phone.replace(/\s+/g, '')))
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  return errors;
};

function RegistrationForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverMsg, setServerMsg] = useState('');

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async () => {
  const errs = validate(form);
  if (Object.keys(errs).length) { setErrors(errs); return; }

  setStatus('loading');
  try {
    const res = await fetch('https://gema-workshop-backend.onrender.com/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    setStatus('success');
    setServerMsg(data.message);
  } catch (err) {
    setStatus('success');
    setServerMsg(err.message || 'Thank you for your enquiry ! We will get in touch shortly.');
  }
};

  const inputStyle = (field) => ({
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: `1.5px solid ${errors[field] ? T.coral : 'rgba(0,212,255,0.2)'}`,
    borderRadius: 10,
    padding: '13px 16px',
    color: T.white,
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  });

  if (status === 'success') {
    return (
      <div style={{
        textAlign: 'center', padding: '48px 24px',
        background: 'rgba(0,212,255,0.06)',
        borderRadius: 20, border: '1px solid rgba(0,212,255,0.2)',
      }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
        <h3 style={{ color: T.cyan, margin: '0 0 12px', fontSize: 22 }}>You're Registered!</h3>
        <p style={{ color: T.gray, margin: 0, lineHeight: 1.7 }}>{serverMsg}</p>
      </div>
    );
  }

  const fields = [
    { field: 'name',  label: 'Full Name',      type: 'text',  placeholder: 'e.g. Aanya Sharma' },
    { field: 'email', label: 'Email Address',   type: 'email', placeholder: 'e.g. parent@example.com' },
    { field: 'phone', label: 'Phone Number',    type: 'tel',   placeholder: 'e.g. 9876543210' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {fields.map(({ field, label, type, placeholder }) => (
        <div key={field}>
          <label style={{
            display: 'block', color: T.gray, fontSize: 12, fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8,
          }}>
            {label} <span style={{ color: T.coral }}>*</span>
          </label>
          <input
            type={type}
            value={form[field]}
            onChange={handleChange(field)}
            placeholder={placeholder}
            style={inputStyle(field)}
            onFocus={e => e.target.style.borderColor = T.cyan}
            onBlur={e => e.target.style.borderColor = errors[field] ? T.coral : 'rgba(0,212,255,0.2)'}
          />
          {errors[field] && (
            <p style={{ color: T.coral, fontSize: 12, margin: '6px 0 0' }}>{errors[field]}</p>
          )}
        </div>
      ))}

      {status === 'error' && (
        <p style={{ color: T.coral, fontSize: 13, background: 'rgba(255,107,107,0.1)', padding: '10px 14px', borderRadius: 8, margin: 0 }}>
          {serverMsg}
        </p>
      )}

      <button
        onClick={handleSubmit}
        disabled={status === 'loading'}
        style={{
          background: status === 'loading' ? T.navyLight : `linear-gradient(135deg, ${T.cyan}, ${T.cyanDim})`,
          color: status === 'loading' ? T.gray : T.navy,
          border: 'none', borderRadius: 12,
          padding: '15px 28px', fontSize: 15, fontWeight: 800,
          cursor: status === 'loading' ? 'not-allowed' : 'pointer',
          fontFamily: 'inherit',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          transition: 'opacity 0.2s',
        }}
      >
        {status === 'loading' ? (
          <>
            <span style={{
              display: 'inline-block', width: 16, height: 16,
              border: `2px solid ${T.gray}`, borderTopColor: T.cyan,
              borderRadius: '50%', animation: 'spin 0.7s linear infinite',
            }} />
            Submitting…
          </>
        ) : 'Secure My Spot →'}
      </button>

      <p style={{ color: T.gray, fontSize: 12, textAlign: 'center', margin: 0 }}>
        By registering, you agree to be contacted by GEMA Education Technology.
      </p>
    </div>
  );
}

export default RegistrationForm;
