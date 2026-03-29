const express = require('express');
const router = express.Router();
const projectsController = require('../controllers/projects.controller');
const validationMiddleware = require('../middleware/validation.middleware');
const { projectValidationRules } = require('../validators/project.validator');

// GET wszystkie projekty
router.get('/', projectsController.getAllProjects);

// GET projekt po ID
router.get('/:id', projectsController.getProjectById);

// POST nowy projekt
router.post(
  '/',
  projectValidationRules,
  validationMiddleware,
  projectsController.createProject
);

// PUT edycja projektu
router.put(
  '/:id',
  projectValidationRules,
  validationMiddleware,
  projectsController.updateProject
);

// DELETE projekt
router.delete('/:id', projectsController.deleteProject);

module.exports = router;