const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Application = require('../models/Application');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    const error = new Error('JWT_SECRET is not configured');
    error.status = 500;
    throw error;
  }

  return jwt.sign({ sub: userId.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.register = async (req, res) => {
  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: 'Authentication is not configured. Set JWT_SECRET on the server.' });
  }

  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!name || name.length > 80) {
    return res.status(400).json({ message: 'Enter a name no longer than 80 characters' });
  }
  if (!emailPattern.test(email)) {
    return res.status(400).json({ message: 'Enter a valid email address' });
  }
  if (password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters' });
  }

  await User.create({ name, email, password });
  res.status(201).json({ message: 'Account created, please log in' });
};

exports.login = async (req, res) => {
  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ message: 'Authentication is not configured. Set JWT_SECRET on the server.' });
  }

  const body = req.body || {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  res.json({ token: createToken(user._id) });
};

exports.profile = async (req, res) => {
  const [user, totalApplications] = await Promise.all([
    User.findById(req.userId).select('_id name email createdAt'),
    Application.countDocuments({ owner: req.userId }),
  ]);

  if (!user) return res.status(404).json({ message: 'User not found' });

  res.json({
    id: user._id,
    name: user.name || '',
    email: user.email,
    createdAt: user.createdAt,
    totalApplications,
  });
};

exports.updateProfile = async (req, res) => {
  const body = req.body || {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';

  if (!name || name.length > 80) {
    return res.status(400).json({ message: 'Enter a name no longer than 80 characters' });
  }
  if (!emailPattern.test(email)) {
    return res.status(400).json({ message: 'Enter a valid email address' });
  }

  const user = await User.findById(req.userId).select('+password');
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (newPassword) {
    const currentPassword =
      typeof body.currentPassword === 'string' ? body.currentPassword : '';
    if (!currentPassword) {
      return res.status(400).json({ message: 'Enter your current password to change it' });
    }
    if (!(await user.comparePassword(currentPassword))) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ message: 'New password must be at least 8 characters' });
    }
    user.password = newPassword;
  }

  user.name = name;
  user.email = email;
  await user.save();

  const totalApplications = await Application.countDocuments({ owner: req.userId });
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    totalApplications,
  });
};
