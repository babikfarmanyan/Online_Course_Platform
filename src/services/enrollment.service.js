
const {Course, Enrollment, User} = require('../models');
const AppError = require('../utils/AppError');
const COURSE_ERRORS = require('../constants/errors/course.errors');
const ENROLLMENT_ERRORS = require('../constants/errors/enrollment.errors');
const {sequelize} = require('../config/database');

const enrollStudent = async function (userId, courseId) {
    return await sequelize.transaction(async (t) => {

        const course = await Course.findByPk(courseId, { transaction: t });

        if (!course) {
            throw new AppError(COURSE_ERRORS.NOT_FOUND.message, COURSE_ERRORS.NOT_FOUND.statusCode);
        }

        if (!course.isPublished) {
            throw new AppError(COURSE_ERRORS.NOT_PUBLISHED.message, COURSE_ERRORS.NOT_PUBLISHED.statusCode);
        }

        if (course.instructorId === userId) {
            throw new AppError(ENROLLMENT_ERRORS.OWN_COURSE.message, ENROLLMENT_ERRORS.OWN_COURSE.statusCode);
        }

        const isEnrolled = await Enrollment.findOne({
            where: { userId, courseId },
            transaction: t
        });

        if (isEnrolled) {
            throw new AppError(ENROLLMENT_ERRORS.ALREADY_ENROLLED.message, ENROLLMENT_ERRORS.ALREADY_ENROLLED.statusCode);
        }

        const newEnrollment = await Enrollment.create(
            { userId, courseId, status: 'active', progress: 0 },
            { transaction: t }
        );

        return newEnrollment;
    });
}

const getMyEnrollments = async function (userId) {
    return await Enrollment.findAll({
        where: {userId},
        include: [
            {
                model: Course,
                include: [
                    {
                        model: User,
                        as: 'instructor',
                        attributes: ['id', 'fullName', 'email'],
                    }
                ]
            }
        ]
    });
}

const updateProgress = async (enrollmentId, userId, progress) => {
    const enrollment = await Enrollment.findByPk(enrollmentId);

    if (!enrollment) {
        throw new AppError(ENROLLMENT_ERRORS.NOT_FOUND.message, ENROLLMENT_ERRORS.NOT_FOUND.statusCode);
    }

    if (enrollment.userId !== userId) {
        throw new AppError(ENROLLMENT_ERRORS.NOT_OWNER.message, ENROLLMENT_ERRORS.NOT_OWNER.statusCode);
    }

    if (progress === undefined || progress < 0 || progress > 100) {
        throw new AppError(ENROLLMENT_ERRORS.INVALID_PROGRESS.message, ENROLLMENT_ERRORS.INVALID_PROGRESS.statusCode);
    }

    if (enrollment.status === 'cancelled') {
        throw new AppError(ENROLLMENT_ERRORS.INVALID_PROGRESS.message, ENROLLMENT_ERRORS.INVALID_PROGRESS.statusCode);
    }

    enrollment.progress = progress;

    if (progress === 100) {
        enrollment.status = 'completed';
    }

    await enrollment.save();
    return enrollment;
}


const cancelEnrollment = async function (enrollmentId, user) {
    const enrollment = await Enrollment.findByPk(enrollmentId);

    if (!enrollment) {
        throw new AppError(ENROLLMENT_ERRORS.NOT_FOUND.message, ENROLLMENT_ERRORS.NOT_FOUND.statusCode);
    }

    if (user.role !== 'admin' && enrollment.userId !== user.id) {
        throw new AppError(ENROLLMENT_ERRORS.NOT_OWNER.message, ENROLLMENT_ERRORS.NOT_OWNER.statusCode);
    }

    enrollment.status = 'cancelled';
    await enrollment.save();

    return enrollment;
}

const getAllEnrollments = async function (query = {}) {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;
    const offset = (page - 1) * limit;

    return await Enrollment.findAndCountAll({
        limit,
        offset,
        include: [
            {
                model: User,
                attributes: ['id', 'fullName', 'email'],
            },
            {
                model: Course,
            }
        ]
    })
}

module.exports = {enrollStudent, cancelEnrollment, updateProgress, getAllEnrollments, getMyEnrollments};