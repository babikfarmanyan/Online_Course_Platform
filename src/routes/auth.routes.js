
const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const {authenticate} = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const {loginSchema, registerSchema} = require('../validations/auth.validation');

router.post('/register', validate(registerSchema), authController.register);

router.post('/login', validate(loginSchema), authController.login);

router.get('/me', authenticate, authController.getMe);

router.post('/logout', authController.logout);

router.post('/refresh', authController.refresh);

module.exports = router;