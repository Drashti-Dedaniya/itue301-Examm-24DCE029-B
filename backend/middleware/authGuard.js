const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authorization = req.headers.authorization || '';
  const match = authorization.match(/^Bearer\s+([^\s]+)$/i);
  if (!match) {
    return res.status(401).json({ success: false, message: 'Missing, invalid or expired token' });
  }

  try {
    const payload = jwt.verify(match[1], process.env.JWT_SECRET);
    if (!payload.id || !payload.role) throw new Error('Required token claims are missing');
    req.user = { id: String(payload.id), role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Missing, invalid or expired token' });
  }
};