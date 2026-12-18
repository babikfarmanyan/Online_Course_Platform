
const authService = require('../services/auth.service');
const asyncHandler = require('../utils/asyncHandler');
const { NODE_ENV } = require('../config/env');

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 15 * 60 * 60 * 1000,
}

const register = asyncHandler(async (req, res) => {
    const {user, accessToken, refreshToken} = await authService.register(req.body);

    res.cookie('refresh_token', refreshToken, COOKIE_OPTIONS);

    return res.status(201).json({
        success: true,
        data: {user, accessToken},
    });
});

const login = asyncHandler(async (req, res) => {
    const {user, accessToken, refreshToken} = await authService.login(req.body);

    res.cookie('refresh_token', refreshToken, COOKIE_OPTIONS);

    return res.status(200).json({
        success: true,
        data: {user, accessToken},
    })
});

const refresh = asyncHandler(async (req, res) => {
    const incomingRefreshToken = req.cookie?.refreshToken;
    const { accessToken, refreshToken } = await authService.refreshToken(incomingRefreshToken);

    res.cookie('refresh_token', refreshToken, COOKIE_OPTIONS);

    return res.status(200).json({
        success: true,
        data: { accessToken },
    });
});

const logout = asyncHandler(async (req, res) => {
    const incomingRefreshToken = req.cookie?.refreshToken;
    await authService.logout(incomingRefreshToken);

    res.clearCookie('refresh_token', {
        httpOnly: true,
        secure: NODE_ENV === 'production',
        sameSite: 'strict',
    });

    return res.status(200).json({
        success: true,
        data: {
            message: 'Logged out successfully.'
        },
    });
});

const getMe = asyncHandler(async (req, res) => {
    const result = await authService.getMe(req.user.id);
    return res.status(200).json({
        success: true,
        data: result,
    })
});

module.exports = {register, login, getMe, refresh, logout};