
const { User, Course, Enrollment } = require('../models');
const AppError = require('../utils/AppError');
const USER_ERRORS = require('../constants/errors/user.errors');
const ROLES = require('../constants/roles');

const getAllUsers = async function (query = {}) {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;
    const offset = (page - 1) * limit;

    const safeQuery = {};
    if (query.role) {
        safeQuery.role = query.role;
    }

    return await User.findAndCountAll({
        where: safeQuery,
        limit,
        offset,
        order: [['createdAt', 'DESC']],
    });
};

const getUserById = async function (userId) {
    const user = await User.findByPk(userId);

    if (!user) {
        throw new AppError(USER_ERRORS.NOT_FOUND.message, USER_ERRORS.NOT_FOUND.statusCode);
    }

    if (user.role === ROLES.INSTRUCTOR) {
        return await User.findByPk(userId, {
            include: [{
                model: Course,
                as: 'courses',
            }]
        });
    }

    if (user.role === ROLES.STUDENT) {
        return await User.findByPk(userId, {
            include: [{
                model: Course,
                as: 'enrolledCourses',
                through: {
                    attributes: ['status', 'progress', 'enrolledAt']}
            }]
        })
    }

    return user;
}

const updateUserRole = async function (targetUserId, role, adminId) {
    if (parseInt(targetUserId, 10) === parseInt(adminId, 10)) {
        throw new AppError(USER_ERRORS.CANNOT_CHANGE_OWN_ROLE.message, USER_ERRORS.CANNOT_CHANGE_OWN_ROLE.statusCode);
    }

    if (!role || !(Object.values(ROLES).includes(role))) {
        throw new AppError(USER_ERRORS.INVALID_ROLE.message, USER_ERRORS.INVALID_ROLE.statusCode);
    }

    const user = await User.findByPk(targetUserId);

    if (!user) {
        throw new AppError(USER_ERRORS.NOT_FOUND.message, USER_ERRORS.NOT_FOUND.statusCode);
    }

    user.role = role;
    await user.save();

    return user.toJSON();
}

const deleteUser = async function (targetUserId, adminId) {
    if (parseInt(targetUserId, 10) === parseInt(adminId, 10)) {
        throw new AppError(USER_ERRORS.CANNOT_DELETE_SELF.message, USER_ERRORS.CANNOT_DELETE_SELF.statusCode);
    }

    const user = await User.findByPk(targetUserId);

    if (!user) {
        throw new AppError(USER_ERRORS.NOT_FOUND.message, USER_ERRORS.NOT_FOUND.statusCode);
    }

    await user.destroy();

    return true;
}
module.exports = {getAllUsers, getUserById, updateUserRole, deleteUser};