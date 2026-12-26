require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const applicationRoutes = require('./routes/applicationRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ['http://localhost:5173', 'https://careeriq-v5mw.vercel.app'],
}));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Express 5 forwards errors from async handlers to this function
app.use((err, req, res, next) => {
  if (err.code === 11000) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.status && err.status < 500) {
    return res.status(err.status).json({ message: 'Invalid request' });
  }
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

connectDB()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => {
    console.error('Startup failed:', err.message);
    process.exit(1);
  });