const jwt = require('jsonwebtoken');
require('dotenv').config();
const commonhelper = require('../controller/commonhelper');
const constants = require('../constants/constants');
const Token = require('../database/model/token');

const JWT_SECRET = process.env.JWT_SECRET;

function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization']?.split(' ')[1];
    if (!authHeader) {
        return commonhelper.responseHandler(res, constants.unauthorized, null, 'Authorization header missing', '');
    }

    jwt.verify(authHeader, JWT_SECRET, async (err, user) => {
        if (err) {
            return commonhelper.responseHandler(res, constants.unauthorized, null, 'Invalid token', err);
        }
        req.user = user;
        const token = await Token.findOne({ where: { token: authHeader } });
        if (!token) {
            return commonhelper.responseHandler(res, constants.unauthorized, null, 'Invalid token', '');
        }
        next();
    });
}

module.exports = authMiddleware;