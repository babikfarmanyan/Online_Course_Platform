module.exports = {
    VALIDATION_ERROR: {
        message: 'Invalid input data provided.',
        statusCode: 400,
    },
    MISSING_REQUIRED_FIELDS: {
        message: 'Please fill in all required fields.',
        statusCode: 400,
    },
    INVALID_ID_FORMAT: {
        message: 'Provided ID format is invalid.',
        statusCode: 400,
    },
    INVALID_PAYLOAD: {
        message: 'Request body payload cannot be empty.',
        statusCode: 400,
    },
};