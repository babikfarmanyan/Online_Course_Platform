
const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');
const lessonController = require('../controllers/lesson.controller');
const {authenticate, authorize} = require('../middlewares/auth.middleware');
const ROLES = require('../constants/roles');
const {createCourseSchema, updateCourseSchema} = require('../validations/course.validation');
const validate = require('../middlewares/validate.middleware');
const {createLessonSchema} = require('../validations/lesson.validation');

router.get('/', courseController.getAllCourses);
router.get('/my', authenticate, authorize(ROLES.INSTRUCTOR), courseController.getMyCourses);
router.get('/:id', courseController.getCourseById);
router.post('/', authenticate, authorize(ROLES.INSTRUCTOR, ROLES.ADMIN), validate(createCourseSchema), courseController.createCourse);
router.put('/:id', authenticate, authorize(ROLES.INSTRUCTOR, ROLES.ADMIN),validate(updateCourseSchema), courseController.updateCourse);
router.delete('/:id', authenticate, authorize(ROLES.INSTRUCTOR, ROLES.ADMIN), courseController.deleteCourse);
router.get('/:id/students', authenticate, authorize(ROLES.INSTRUCTOR, ROLES.ADMIN), courseController.getCourseStudents);
router.get('/:courseId/lessons', authenticate, lessonController.getCourseLessons);
router.post('/:courseId/lessons', authenticate, authorize(ROLES.INSTRUCTOR, ROLES.ADMIN), validate(createLessonSchema), lessonController.createLesson);

module.exports = router;