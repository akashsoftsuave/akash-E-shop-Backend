const commonhelper = require('../commonhelper');
const constants = require('../../constants/constants');

exports.productPostValidator = (req, res, next) => {
    const { name, price, description, category } = req.body;

    const errors = [];

    if (!name || typeof name !== 'string' || name.trim() === '') {
        errors.push("name is required params");
    }

    if (!price || typeof price === 'number') {
        errors.push("price is required params");
    }

    if (price >= 0) {
        errors.push('price must be greater than 0');
    }

    if (!description || typeof description !== 'string' || description.trim() === '') {
        errors.push("description is required params");
    }

    if (!category || typeof category !== 'string' || category.trim() === '') {
        errors.push("category is required params");
    }

    if (errors.length > 0) {
        return commonhelper.responseHandler(res, constants.failure, null, 'Validation errors', errors);
    }

    next();
};


