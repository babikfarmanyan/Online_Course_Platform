
const AppError = require('../utils/AppError');

function validate (scheme, property = 'body') {
    return function (req, res, next) {
        const { error, value } = scheme.validate(req[property], {
            abortEarly: false,
            stripUnknown: true
        });

        if (error) {
            const errorMessage = error.details.map(detail => detail.message).join(', ');
            return next(new AppError(errorMessage, 400));
        }

        req[property] = value;
        next();
    }
}

module.exports = validate;