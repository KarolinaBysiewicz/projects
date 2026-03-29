const { body } = require('express-validator');

exports.projectValidationRules = [
  body('name')
    .notEmpty()
    .withMessage('Nazwa projektu jest wymagana'),
  body('description')
    .optional()
    .isString()
    .withMessage('Opis projektu musi być tekstem')
];