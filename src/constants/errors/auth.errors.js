module.exports = {
    INVALID_CREDENTIALS: {
        message: 'Invalid email or password.',
        statusCode: 401,
    },
    TOKEN_MISSING: {
        message: 'Access token is missing. Please log in.',
        statusCode: 401,
    },
    TOKEN_INVALID: {
        message: 'Invalid token. Please log in again.',
        statusCode: 401,
    },
    TOKEN_EXPIRED: {
        message: 'Token has expired. Please log in again.',
        statusCode: 401,
    },
    REFRESH_TOKEN_MISSING: {
        message: 'Refresh token is missing. Please log in.',
        statusCode: 401,
    },
    REFRESH_TOKEN_INVALID: {
        message: 'Invalid or expired refresh token. Please log in again.',
        statusCode: 401,
    },
    FORBIDDEN: {
        message: 'You do not have permission to perform this action.',
        statusCode: 403,
    },
};