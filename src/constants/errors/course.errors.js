module.exports = {
    NOT_FOUND: {
        message: 'Course not found.',
        statusCode: 404,
    },
    NOT_OWNER: {
        message: 'You are not the owner of this course.',
        statusCode: 403,
    },
    NOT_PUBLISHED: {
        message: 'This course is not published yet.',
        statusCode: 400,
    },
    INVALID_PRICE: {
        message: 'Invalid course price specified.',
        statusCode: 400,
    },
};