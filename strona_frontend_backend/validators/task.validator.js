const { body } = require('express-validator');

exports.taskValidationRules = [
  body('title')
    .notEmpty()
    .withMessage('Tytuł zadania jest wymagany'),
  body('status')
    .optional()
    .isIn(['pending', 'in progress', 'done'])
    .withMessage('Niepoprawny status'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Niepoprawny priorytet'),
  body('project_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Niepoprawny projekt')
];