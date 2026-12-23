const requiredFields = ['name', 'email', 'title', 'biography'];

function validateProfile(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Send a JSON object' });
  }

  const profile = {};
  for (const field of requiredFields) {
    const value = body[field];
    if (typeof value !== 'string' || !value.trim()) {
      return res.status(400).json({ error: field + ' must be a non-empty string' });
    }
    profile[field] = value.trim();
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(profile.email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  req.body = profile;
  return next();
}

module.exports = validateProfile;
