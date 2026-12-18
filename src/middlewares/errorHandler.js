
const AppError = require('../utils/AppError');
const AUTH_ERRORS = require('../constants/errors/auth.errors');
const VALIDATION_ERRORS = require('../constants/errors/validation.errors');


function errorHandler (err, req, res, next) {
    let error = err;

    if (error instanceof SyntaxError && error.statusCode === 400 && 'body' in error) {
        return res.status(error.statusCode).json({
            success: false,
            statusCode: error.statusCode,
            message: 'Invalid JSON format',
        });
    }

    error.statusCode = error.statusCode || 500;

    if (err.name === 'SequelizeValidationError') {
        const message = err.errors.map((e) => e.message).join(', ');
        error = new AppError(message, 400);
    }

    if (err.name === 'SequelizeUniqueConstraintError') {
        const message = err.errors.map((e) => e.message).join(', ');
        error = new AppError(message, 409);
    }

    if (err.name === 'SequelizeForeignKeyConstraintError') {
        error = new AppError(VALIDATION_ERRORS.INVALID_ID_FORMAT.message, VALIDATION_ERRORS.INVALID_ID_FORMAT.statusCode);
    }

    if (err.name === 'JsonWebTokenError') {
        error = new AppError(AUTH_ERRORS.TOKEN_INVALID.message, AUTH_ERRORS.TOKEN_INVALID.statusCode);
    }

    if (err.name === 'TokenExpiredError') {
        error = new AppError(AUTH_ERRORS.TOKEN_EXPIRED.message, AUTH_ERRORS.TOKEN_EXPIRED.statusCode);
    }

    if (error.isOperational) {
        return res.status(error.statusCode).json({
            success: false,
            statusCode: error.statusCode,
            message: error.message,
        });
    }

    console.error(err);
    return res.status(500).json({
        success: false,
        statusCode: 500,
        message: 'Something went wrong',
    });
}

module.exports = errorHandler;