const jwtUtils = require('../utils/jwt');

/**
 * Middleware untuk verifikasi JWT (Satpam)
 */
const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access token is required'
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwtUtils.verifyToken(token);

    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }

    // Masukkan data user ke request
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Authentication failed'
    });
  }
};

// Ekspor sebagai fungsi tunggal (WAJIB)
module.exports = auth;