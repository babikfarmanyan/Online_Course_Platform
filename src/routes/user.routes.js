

const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const {authenticate, authorize} = require('../middlewares/auth.middleware');
const ROLES = require('../constants/roles');

router.use(authenticate, authorize(ROLES.ADMIN));

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.patch('/:id/role', userController.updateUserRole);
router.delete('/:id', userController.deleteUser);

module.exports = router;