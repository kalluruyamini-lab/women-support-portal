const jwt = require('jsonwebtoken');

module.exports = function requireAdmin(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Login required' });
  }
  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    if (data.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
    req.admin = data;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};
