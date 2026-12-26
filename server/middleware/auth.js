const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authorization = req.headers.authorization || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  if (!process.env.JWT_SECRET) {
    return res
      .status(500)
      .json({ message: 'Authentication is not configured. Set JWT_SECRET on the server.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof payload === 'string' || !payload.sub) {
      return res.status(401).json({ message: 'Invalid or expired session. Please log in again.' });
    }
    req.userId = payload.sub;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid or expired session. Please log in again.' });
    }
    next(error);
  }
};
