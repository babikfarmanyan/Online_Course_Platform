
const express = require('express');
const router = express.Router();

const authRouter = require('./auth.routes');
const courseRouter = require('./course.routes');
const enrollmentRouter = require('./enrollment.routes');
const lessonRouter = require('./lesson.routes');
const usersRouter = require('./user.routes');

router.use('/auth', authRouter);
router.use('/courses', courseRouter);
router.use('/enrollments', enrollmentRouter);
router.use('/lessons', lessonRouter);
router.use('/users', usersRouter);

module.exports = router;