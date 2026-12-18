module.exports = {
    NOT_FOUND: {
        message: 'Lesson not found.',
        statusCode: 404,
    },
    ORDER_EXISTS: {
        message: 'A lesson with this order number already exists.',
        statusCode: 409,
    },
    NOT_ENROLLED: {
        message: 'You must be enrolled in the course to view this lesson.',
        statusCode: 403,
    },
    INVALID_DURATION: {
        message: 'Invalid lesson duration specified.',
        statusCode: 400,
    },
};