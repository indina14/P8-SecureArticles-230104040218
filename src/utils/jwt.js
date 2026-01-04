const jwt = require('jsonwebtoken');
const config = require('../config/env');

class JWTUtils {
  /**
   * Generate access token
   */
  generateAccessToken(payload) {
    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.accessExpiresIn
    });
  }

  /**
   * Generate refresh token
   */
  generateRefreshToken(payload) {
    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.refreshExpiresIn
    });
  }

  /**
   * Verify token
   */
  verifyToken(token) {
    try {
      return jwt.verify(token, config.jwt.secret);
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('Token expired');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new Error('Invalid token');
      }
      throw error;
    }
  }

  /**
   * Decode token without verification (untuk debugging)
   */
  decodeToken(token) {
    return jwt.decode(token);
  }

  /**
   * Get token expiration date
   */
  getTokenExpiration(expiresIn) {
    const now = new Date();
    const duration = this.parseDuration(expiresIn);
    return new Date(now.getTime() + duration);
  }

  /**
   * Parse duration string (e.g., '15m', '7d') to milliseconds
   */
  parseDuration(duration) {
    const units = {
      s: 1000,
      m: 60 * 1000,
      h: 60 * 60 * 1000,
      d: 24 * 60 * 60 * 1000
    };

    const match = duration.match(/^(\d+)([smhd])$/);
    if (!match) throw new Error('Invalid duration format');

    const [, value, unit] = match;
    return parseInt(value) * units[unit];
  }
}

module.exports = new JWTUtils();