const commonhelper = require('../../controller/commonhelper');
const constants = require('../../constants/constants');
const AuthService = require('./authService');

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await AuthService.login(email, password);
        if(!result) {
            return commonhelper.responseHandler(res, constants.unauthorized, null, 'Invalid email or password', '');
        }
        return commonhelper.responseHandler(res, constants.getInfo, result, 'Login successful', {});
    } catch (err) {
        return commonhelper.responseHandler(res, constants.unauthorized, null, 'Login failed ', err);
    }
};

exports.register = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const result = await AuthService.register(name, email, password, role);
        const data = {
            id: result.userid,
            email: result.email
        }
        return commonhelper.responseHandler(res, constants.postInfo, data, 'User registerd, login to continue','');
    } catch (err) {
        return commonhelper.responseHandler(res, constants.failure, null, 'register failed', err)
    }
}

exports.logout = async (req, res) => {
    try {
        const tokenValue = req.headers['authorization']?.split(' ')[1];
        if(!tokenValue) {
            return commonhelper.responseHandler(res, constants.unauthorized, null, 'Authorization header missing', '');
        }
        await AuthService.logout(tokenValue);
        return commonhelper.responseHandler(res, constants.getInfo, null, 'Logout successful', '');
    } catch (err) {
        return commonhelper.responseHandler(res, constants.failure, null, "logout failed", err);
    }
};