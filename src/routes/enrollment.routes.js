
const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollment.controller');
const {authenticate, authorize} = require('../middlewares/auth.middleware');
const ROLES = require('../constants/roles');
const { enrollSchema, updateProgressSchema } = require('../validations/enrollment.validation');
const validate = require('../middlewares/validate.middleware');

router.use(authenticate);

router.post('/', authorize(ROLES.STUDENT), validate(enrollSchema), enrollmentController.enrollStudent);
router.get('/me', authorize(ROLES.STUDENT), enrollmentController.getMyEnrollments);
router.patch('/:id/progress', authorize(ROLES.STUDENT), validate(updateProgressSchema), enrollmentController.updateProgress);
router.delete('/:id', enrollmentController.cancelEnrollment);
router.get('/', authorize(ROLES.ADMIN), enrollmentController.getAllEnrollments);

module.exports = router;