
const bcrypt = require('bcryptjs');
const {User} = require('../models');
const AppError = require('../utils/AppError');
const USER_ERRORS = require('../constants/errors/user.errors');
const AUTH_ERRORS = require('../constants/errors/auth.errors');
const ROLES = require('../constants/roles');
const { JWT_REFRESH_EXPIRES_IN } = require('../config/env.js');
const {generateToken, generateRefreshToken, verifyRefreshToken} = require('../utils/jwt');
const { redisClient } = require('../config/redis.js');


const REFRESH_TOKEN_TTL = Number(JWT_REFRESH_EXPIRES_IN.slice(0, -1)) * 24 * 60 * 60;

const issueTokens = async function (user) {
    const accessToken = await generateToken(user);
    const {token: refreshToken, jti} = generateRefreshToken(user);

    const redisKey = `refresh_token:${user.id}:${jti}`;
    await redisClient.set(redisKey, 'valid', 'EX', REFRESH_TOKEN_TTL);

    return {accessToken, refreshToken};
}


const register = async function (userData) {

    const existingUser = await User.findOne({
        where: {
            email: userData.email
        }
    });

    if (existingUser) {
        throw new AppError(USER_ERRORS.EMAIL_EXISTS.message, USER_ERRORS.EMAIL_EXISTS.statusCode);
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const newUser = await User.create({
        fullName: userData.fullName,
        email: userData.email,
        password: hashedPassword,
        role: ROLES.STUDENT,
    });

    const {accessToken, refreshToken} = await issueTokens(newUser);

    const userJSON = newUser.toJSON();
    delete userJSON.password;

    return {
        user: userJSON,
        accessToken,
        refreshToken
    };
};

const login = async function (credentials) {
    const user = await User.scope('withPassword').findOne({
        where: {
            email: credentials.email
        }
    });

    if (!user) {
        throw new AppError(AUTH_ERRORS.INVALID_CREDENTIALS.message, AUTH_ERRORS.INVALID_CREDENTIALS.statusCode);
    }

    const isCorrectPassword = await bcrypt.compare(credentials.password, user.password);

    if (!isCorrectPassword) {
        throw new AppError(AUTH_ERRORS.INVALID_CREDENTIALS.message, AUTH_ERRORS.INVALID_CREDENTIALS.statusCode);
    }

    const {accessToken, refreshToken} = await issueTokens(user);

    const userJSON = user.toJSON();
    delete userJSON.password;

    return {
        user: userJSON,
        accessToken,
        refreshToken
    };
}

const getMe = async function (userId) {
    const user = await User.findByPk(userId);

    if (!user) {
        throw new AppError(USER_ERRORS.NOT_FOUND.message, USER_ERRORS.NOT_FOUND.statusCode);
    }

    return user;
};

const refreshToken = async function (token) {
    if (!token) {
        throw new AppError(AUTH_ERRORS.REFRESH_TOKEN_MISSING.message, AUTH_ERRORS.REFRESH_TOKEN_MISSING.statusCode);
    }

    let decodedToken;
    try {
        decodedToken = verifyRefreshToken(token);
    }catch(err) {
        throw new AppError(AUTH_ERRORS.REFRESH_TOKEN_INVALID.message, AUTH_ERRORS.REFRESH_TOKEN_INVALID.statusCode);
    }

    const redisKey = `refresh_token:${decodedToken.id}:${decodedToken.jti}`;
    const storedToken = await redisClient.get(redisKey);

    if (!storedToken) {
        throw new AppError(AUTH_ERRORS.REFRESH_TOKEN_INVALID.message, AUTH_ERRORS.REFRESH_TOKEN_INVALID.statusCode);
    }

    await redisClient.del(redisKey);

    const user = await User.findByPk(decodedToken.id);
    if (!user) {
        throw new AppError(USER_ERRORS.NOT_FOUND.message, USER_ERRORS.NOT_FOUND.statusCode);
    }

    const { accessToken, refreshToken } = await issueTokens(user);

    return { accessToken, refreshToken };
}
const logout = async function (token) {
    if (!token) return;

    try {
        const decoded = verifyRefreshToken(token);
        const redisKey = `refresh_token:${decoded.id}:${decoded.jti}`;
        await redisClient.del(redisKey);
    } catch (err) {
    }
};


module.exports = {register, login, getMe, refreshToken, logout};