const jwt = require('jsonwebtoken');
require('dotenv').config();
const commonhelper = require('../controller/commonhelper');
const constants = require('../constants/constants');
const Token = require('../database/model/token');

const JWT_SECRET = process.env.JWT_SECRET;

function adminAuthMiddleware(req, res, next) {
    const authHeader = req.headers['authorization']?.split(' ')[1];
    if (!authHeader) {
        return commonhelper.responseHandler(res, constants.unauthorized, null, 'Authorization header missing', '');
    }

    jwt.verify(authHeader, JWT_SECRET, (err, user) => {
        if (err) {
            return commonhelper.responseHandler(res, constants.unauthorized, null, 'Invalid token', err);
        }
        if (user.role !== 'user') {
            return commonhelper.responseHandler(res, constants.unauthorized, null, 'Access denied: Admins only', '');
        }
        const token = Token.findOne({ where: { token: authHeader } });
        if (!token) {
            return commonhelper.responseHandler(res, constants.unauthorized, null, 'Invalid token', '');
        }
        req.user = user;
        next();
    });
}

module.exports = adminAuthMiddleware;