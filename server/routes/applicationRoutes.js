const express = require('express');
const c = require('../controllers/applicationController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);
router.route('/').get(c.getApplications).post(c.createApplication);
router
  .route('/:id')
  .get(c.getApplication)
  .put(c.updateApplication)
  .delete(c.deleteApplication);

module.exports = router;
