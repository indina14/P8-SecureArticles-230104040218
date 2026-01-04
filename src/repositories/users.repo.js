const User = require('../models/users.model');

const createUser = async (userData) => {
  return await User.create(userData);
};

// TAMBAHKAN FUNGSI INI
const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const isEmailTaken = async (email) => {
  const user = await User.findOne({ email });
  return !!user;
};

const getUserById = async (id) => {
  return await User.findById(id);
};

module.exports = {
  createUser,
  getUserByEmail, // PASTIKAN INI DIEKSPOR
  isEmailTaken,
  getUserById
};