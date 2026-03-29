const express = require('express');
const router = express.Router();
const taskController = require('../controllers/tasks.controller');
const validationMiddleware = require('../middleware/validation.middleware');
const { taskValidationRules } = require('../validators/task.validator');

// GET wszystkie zadania 
router.get('/', taskController.getAllTasks);

// GET zadanie po ID
router.get('/:id', taskController.getTaskById);

// POST nowe zadanie
router.post(
  '/',
  taskValidationRules,
  validationMiddleware,
  taskController.createTask
);

// PUT edycja zadania
router.put(
  '/:id',
  taskValidationRules,
  validationMiddleware,
  taskController.updateTask
);

// DELETE zadanie
router.delete('/:id', taskController.deleteTask);

module.exports = router;