module.exports = {
    NOT_FOUND: {
        message: 'Enrollment record not found.',
        statusCode: 404,
    },
    ALREADY_ENROLLED: {
        message: 'You are already enrolled in this course.',
        statusCode: 409,
    },
    OWN_COURSE: {
        message: 'Instructors cannot enroll in their own courses.',
        statusCode: 400,
    },
    INVALID_PROGRESS: {
        message: 'Invalid enrollment progress percentage specified.',
        statusCode: 400,
    },
    NOT_OWNER: {
        message: 'You do not have access to this enrollment.',
        statusCode: 403,
    },
};