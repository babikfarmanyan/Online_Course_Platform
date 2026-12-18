const { Course, User, Lesson } = require('../models');
const AppError = require("../utils/AppError");
const COURSE_ERRORS = require('../constants/errors/course.errors');
const ROLES = require('../constants/roles');
const {Op} = require('sequelize');
const {sequelize} = require('../config/database');


const createCourse = async function (courseData, instructorId) {
    if (courseData.price !== undefined && courseData.price < 0) {
        throw new AppError(COURSE_ERRORS.INVALID_PRICE.message, COURSE_ERRORS.INVALID_PRICE.statusCode);
    }

    const newCourse = await Course.create({
        ...courseData,
        instructorId,
    });

    return newCourse;
};


const getAllCourses = async function (filters = {}) {
    const conditions = { isPublished: true };

    if (filters.category) conditions.category = filters.category;
    if (filters.level) conditions.level = filters.level;
    if (filters.search) {
        conditions.title = { [Op.iLike]: `%${filters.search}%` };
    }

    const allCourses = await Course.findAll({
        where: conditions,
        include: [{
            model: User,
            as: 'instructor',
            attributes: ['id', 'fullName', 'email'],
        }],
        attributes: {
            include: [
                [
                    sequelize.literal(`(
                        SELECT COUNT(*)::int
                        FROM "Lessons" AS "lessons"
                        WHERE "lessons"."courseId" = "Course"."id"
                    )`),
                    'lessonsCount'
                ]
            ]
        }
    });

    return allCourses;
};


const getCourseById = async function (courseId, user = null) {
    const course = await Course.findByPk(courseId, {
        include: [
            {
                model: User,
                as: 'instructor',
                attributes: ['id', 'fullName', 'email'],
            },
            {
                model: Lesson,
                as: 'lessons'
            }
        ],
        order: [[{ model: Lesson, as: 'lessons' }, 'order', 'ASC']]
    });

    if (!course) {
        throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
    }

    if (!course.isPublished) {
        const isAdmin = user && user.role === ROLES.ADMIN;
        const isOwner = user && course.instructorId === user.id;

        if (!isAdmin && !isOwner) {
            throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
        }
    }

    return course;
};


const getMyCourses = async function (instructorId) {
    return await Course.findAll({
        where: { instructorId },
        include: [{
            model: Lesson,
            as: 'lessons'
        }]
    });
};

const updateCourse = async function (courseId, updateData, user) {
    const course = await Course.findByPk(courseId);

    if (!course) {
        throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
    }

    const isAdmin = user.role === ROLES.ADMIN;
    const isOwner = course.instructorId === user.id;

    if (!isAdmin && !isOwner) {
        throw new AppError(COURSE_ERRORS.NOT_OWNER.message, COURSE_ERRORS.NOT_OWNER.statusCode);
    }

    if (updateData.price !== undefined && updateData.price < 0) {
        throw new AppError(COURSE_ERRORS.INVALID_PRICE.message, COURSE_ERRORS.INVALID_PRICE.statusCode);
    }

    await course.update(updateData);
    return course;
};

const deleteCourse = async function (courseId, user) {
    const course = await Course.findByPk(courseId);

    if (!course) {
        throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
    }

    const isAdmin = user.role === ROLES.ADMIN;
    const isOwner = course.instructorId === user.id;

    if (!isAdmin && !isOwner) {
        throw new AppError(COURSE_ERRORS.NOT_OWNER.message, COURSE_ERRORS.NOT_OWNER.statusCode);
    }

    await course.destroy();
    return { success: true };
};

const getCourseStudents = async function (courseId, user) {
    const course = await Course.findByPk(courseId);

    if (!course) {
        throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
    }

    const isAdmin = user.role === ROLES.ADMIN;
    const isOwner = course.instructorId === user.id;

    if (!isAdmin && !isOwner) {
        throw new AppError(COURSE_ERRORS.NOT_OWNER.message, COURSE_ERRORS.NOT_OWNER.statusCode);
    }

    return await Course.findByPk(courseId, {
        attributes: ['id', 'title'],
        include: [{
            model: User,
            as: 'students',
            attributes: ['id', 'fullName', 'email'],
            through: {
                attributes: ['status', 'progress', 'enrolledAt']
            }
        }]
    });
};

module.exports = {
    createCourse,
    getAllCourses,
    getMyCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    getCourseStudents
};