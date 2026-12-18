
const {User} = require('../models');
const {verifyToken} = require('../utils/jwt');
const AppError = require('../utils/AppError');
const AUTH_ERROR = require('../constants/errors/auth.errors');
const asyncHandler = require('../utils/asyncHandler');


const authenticate = asyncHandler(async (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new AppError(AUTH_ERROR.TOKEN_MISSING.message, AUTH_ERROR.TOKEN_MISSING.statusCode);
    }

    const token = authHeader.split(' ')[1];
    const decodedToken = verifyToken(token);

    const user = await User.findByPk(decodedToken.id);
    if (!user) {
        throw new AppError(AUTH_ERROR.TOKEN_INVALID.message, AUTH_ERROR.TOKEN_INVALID.statusCode);
    }

    req.user = user;
    next();
});


const authorize = (...roles) => {
    return function (req, res, next) {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new AppError(AUTH_ERROR.FORBIDDEN.message, AUTH_ERROR.FORBIDDEN.statusCode));
        }
        next();
    };
}

module.exports = {authenticate, authorize};