const router = require('express').Router();
const authController = require('../controller/auth/authController');
const { loginValidator, registerValidator } = require('../controller/auth/authValidator');
const adminAuthMiddleware = require('../middleware/adminAuthMiddleware');

router.post('/login', loginValidator, authController.login);
router.post('/register', registerValidator, adminAuthMiddleware, authController.register);
router.post('/logout', authController.logout);

module.exports = router;