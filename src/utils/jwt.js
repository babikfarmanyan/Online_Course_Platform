

const JWT = require('jsonwebtoken');
const {JWT_SECRET, JWT_EXPIRES_IN, JWT_REFRESH_SECRET, JWT_REFRESH_EXPIRES_IN} = require('../config/env');
const crypto = require('crypto');

function generateToken(user) {
    return JWT.sign({id: user.id, role: user.role}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
}

function generateRefreshToken(user) {
    const jti = crypto.randomUUID();
    const token = JWT.sign({id: user.id, jti: jti}, JWT_REFRESH_SECRET, {expiresIn: JWT_REFRESH_EXPIRES_IN});
    return {token, jti};
}

function verifyToken(token) {
    return JWT.verify(token, JWT_SECRET);
}

function verifyRefreshToken(token) {
    return JWT.verify(token, JWT_REFRESH_SECRET);
}

module.exports = { generateToken, verifyToken , generateRefreshToken, verifyRefreshToken};