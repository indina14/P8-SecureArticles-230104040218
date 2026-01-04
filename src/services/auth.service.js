const userRepo = require('../repositories/users.repo');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/env');

/**
 * Register Service
 */
const register = async (userData) => {
  // 1. Cek apakah email sudah terdaftar
  const isEmailTaken = await userRepo.isEmailTaken(userData.email);
  if (isEmailTaken) {
    throw new Error("Email already registered");
  }

  // 2. Simpan user (Password akan di-hash otomatis oleh users.model.js)
  const newUser = await userRepo.createUser({
    ...userData,
    role: userData.role || 'user'
  });

  // 3. Generate token
  const token = jwt.sign(
    { id: newUser._id, role: newUser.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );

  return {
    user: {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role
    },
    token
  };
};

/**
 * Login Service
 */
const login = async (email, password) => {
  // 1. Cari user berdasarkan email
  const user = await userRepo.getUserByEmail(email);
  if (!user) {
    throw new Error("Invalid email or password");
  }

  // 2. Bandingkan password input dengan password di database
  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new Error("Invalid email or password");
  }

  // 3. Generate token
  const token = jwt.sign(
    { id: user._id, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );

  return {
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role
    },
    token
  };
};

module.exports = {
  register,
  login
};