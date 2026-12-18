
const LESSON_ERRORS = require('../constants/errors/lesson.errors');
const COURSE_ERRORS = require('../constants/errors/course.errors');
const AppError = require('../utils/AppError');
const {Course, Lesson, Enrollment} = require("../models");
const ROLES = require('../constants/roles');
const {sequelize} = require('../config/database');

const createLesson = async function(courseId, lessonData, user){
    return await sequelize.transaction(async (t) =>  {
        const course = await Course.findByPk(courseId, {transaction: t});

        if (!course) {
            throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
        }

        const isAdmin = user.role === ROLES.ADMIN;
        const isOwner = course.instructorId === user.id;

        if (!isAdmin && !isOwner) {
            throw new AppError(COURSE_ERRORS.NOT_OWNER.message, COURSE_ERRORS.NOT_OWNER.statusCode);
        }

        if (!lessonData.order) {
            const maxOrder = await Lesson.max('order', {
                where: { courseId: courseId},
                transaction: t
            });
            lessonData.order = (maxOrder || 0) + 1;
        }else {
            const existingLesson = await Lesson.findOne({
                where: {
                    courseId: courseId,
                    order: lessonData.order
                },
                transaction: t
            });

            if (existingLesson) {
                throw new AppError(LESSON_ERRORS.ORDER_EXISTS.message, LESSON_ERRORS.ORDER_EXISTS.statusCode);
            }
        }

        const newLesson = await Lesson.create({
            ...lessonData,
            courseId
        }, {transaction: t});

        return newLesson;
    })
}

const getCourseLessons = async function(courseId, user){
    const course = await Course.findByPk(courseId);

    if (!course) {
        throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
    }

    const isAdmin = user && user.role === ROLES.ADMIN;
    const isOwner = user && course.instructorId === user.id;

    if (!isAdmin && !isOwner) {

        const enrollment = await Enrollment.findOne({
            where: {
                userId: user.id,
                courseId: courseId,
                status: ['active', 'completed']
            }
        });

        if (!enrollment) {
            throw new AppError(LESSON_ERRORS.NOT_ENROLLED.message, LESSON_ERRORS.NOT_ENROLLED.statusCode);
        }
    }


    return await Lesson.findAll({
        where: {
            courseId: courseId,
        },
        order: [['order', 'ASC']]
    })
}

const getLessonById = async function(lessonId, user){
    const lesson = await Lesson.findByPk(lessonId, {
        include: [{
            model: Course,
            as: 'course'
        }]
    });

    if (!lesson) {
        throw new AppError(LESSON_ERRORS.NOT_FOUND.message, LESSON_ERRORS.NOT_FOUND.statusCode);
    }

    const isAdmin = user && user.role === ROLES.ADMIN;
    const isOwner = user && lesson.course.instructorId === user.id;

    if (!isAdmin && !isOwner) {

        const enrollment = await Enrollment.findOne({
            where: {
                userId: user.id,
                courseId: lesson.courseId,
                status: ['active', 'completed']
            }
        });

        if (!enrollment) {
            throw new AppError(LESSON_ERRORS.NOT_ENROLLED.message, LESSON_ERRORS.NOT_ENROLLED.statusCode);
        }
    }


    return lesson;
}

const updateLesson = async function(lessonId, lessonData, user){
    const lesson = await Lesson.findByPk(lessonId, {
        include: [{
            model: Course,
            as: 'course'
        }]
    });

    if (!lesson) {
        throw new AppError(LESSON_ERRORS.NOT_FOUND.message, LESSON_ERRORS.NOT_FOUND.statusCode);
    }

    const course = lesson.course;
    const isAdmin = user.role === ROLES.ADMIN;
    const isOwner = course.instructorId === user.id;

    if (!isAdmin && !isOwner) {
        throw new AppError(COURSE_ERRORS.NOT_OWNER.message, COURSE_ERRORS.NOT_OWNER.statusCode);
    }

    delete lessonData.order;
    await lesson.update(lessonData);

    return lesson;
}


const deleteLesson = async function(lessonId, user) {
    const lesson = await Lesson.findByPk(lessonId, {
        include: [{
            model: Course,
            as: 'course'
        }]
    });

    if (!lesson) {
        throw new AppError(LESSON_ERRORS.NOT_FOUND.message, LESSON_ERRORS.NOT_FOUND.statusCode);
    }

    const course = lesson.course;
    const isAdmin = user.role === ROLES.ADMIN;
    const isOwner = course.instructorId === user.id;

    if (!isAdmin && !isOwner) {
        throw new AppError(COURSE_ERRORS.NOT_OWNER.message, COURSE_ERRORS.NOT_OWNER.statusCode);
    }

    await lesson.destroy();
    return true;
}

module.exports = {createLesson, getCourseLessons, getLessonById, updateLesson, deleteLesson};