const express = require('express');
const c = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/register', c.register);
router.post('/login', c.login);
router.get('/profile', auth, c.profile);
router.put('/profile', auth, c.updateProfile);

module.exports = router;
