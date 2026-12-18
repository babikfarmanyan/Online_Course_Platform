
const express = require('express');
const router = express.Router();
const lessonController = require('../controllers/lesson.controller');
const {authenticate, authorize} = require('../middlewares/auth.middleware');
const ROLES = require('../constants/roles');
const {updateLessonSchema} = require('../validations/lesson.validation');
const validate = require('../middlewares/validate.middleware');

router.use(authenticate);

router.get('/:id', lessonController.getLessonById);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.INSTRUCTOR), validate(updateLessonSchema), lessonController.updateLesson);
router.delete('/:id', authorize(ROLES.INSTRUCTOR, ROLES.ADMIN), lessonController.deleteLesson);

module.exports = router;