// Field validators for enquiry form data

const validateEnquiry = ({ name, email, phone }) => {
  const errors = [];

  if (!name || name.trim().length < 2)
    errors.push('Name must be at least 2 characters long.');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email))
    errors.push('A valid email address is required.');

  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phone || !phoneRegex.test(phone.replace(/\s+/g, '')))
    errors.push('A valid 10-digit Indian phone number is required.');

  return errors;
};

module.exports = { validateEnquiry };
