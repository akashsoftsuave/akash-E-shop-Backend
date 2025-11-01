const commonhelper = require('../../controller/commonhelper');
const constants = require('../../constants/constants');
const AuthService = require('./authService');

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const result = await AuthService.login(email, password);
        return commonhelper.responseHandler(res, constants.getInfo, result, 'Login successful', {});
    } catch (err) {
        return commonhelper.responseHandler(res, constants.unauthorized, null, 'Login failed', err);
    }
};

exports.register = async (req, res) => {
    const { name, email, password, role } = req.body;
    try {
        const result = await AuthService.register(name, email, password, role);
        return commonhelper.responseHandler(res, constants.postInfo, result, 'User registerd, login to continue','');
    } catch (err) {
        return commonhelper.responseHandler(res, constants.failure, null, 'register failed', err)
    }
}