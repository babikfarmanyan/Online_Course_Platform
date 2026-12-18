module.exports = {
    NOT_FOUND: {
        message: 'User not found.',
        statusCode: 404,
    },
    EMAIL_EXISTS: {
        message: 'User with this email already exists.',
        statusCode: 409,
    },
    INVALID_ROLE: {
        message: 'Invalid user role specified.',
        statusCode: 400,
    },
    CANNOT_DELETE_SELF: {
        message: 'You cannot delete your own account.',
        statusCode: 400,
    },
    CANNOT_CHANGE_OWN_ROLE: {
        message: 'You cannot change your own role.',
        statusCode: 400,
    },
};