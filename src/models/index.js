
const User = require('./user.model.js');
const Course = require('./course.model.js');
const Enrollment = require('./enrollment.model.js');
const Lesson = require('./lesson.model.js');

// 1. Instructor -> Courses (One-to-Many)
User.hasMany(Course, {as: 'courses', foreignKey: 'instructorId', onDelete: 'CASCADE'});
Course.belongsTo(User, {as: 'instructor', foreignKey: 'instructorId'});

// 2. Course -> Lessons (One-to-Many)
Course.hasMany(Lesson, {as: 'lessons', foreignKey: 'courseId', onDelete: 'CASCADE'});
Lesson.belongsTo(Course, {as: 'course', foreignKey: 'courseId'});

// 3. Student <-> Course (Many-to-Many via Enrollment)
User.belongsToMany(Course, {through: Enrollment, as: 'enrolledCourses', foreignKey: 'userId'});
Course.belongsToMany(User, {through: Enrollment, as: 'students', foreignKey: 'courseId'});

Enrollment.belongsTo(Course, {foreignKey: 'courseId'});
Enrollment.belongsTo(User, {foreignKey: 'userId'});

module.exports = {
    User,
    Course,
    Lesson,
    Enrollment,
};