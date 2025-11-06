const router = require('express').Router();
const authController = require('../controller/auth/authController');
const { loginValidator, registerValidator } = require('../controller/auth/authValidator');
const adminAuthMiddleware = require('../middleware/adminAuthMiddleware');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/login', loginValidator, authController.login);
router.post('/register', registerValidator, authController.register);
router.post('/logout', authMiddleware, authController.logout);

module.exports = router;