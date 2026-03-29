const express = require('express');
const cors = require('cors');
const path = require('path');

const taskRoutes = require('./routes/tasks.routes');
const projectRoutes = require('./routes/projects.routes');
const authRoutes = require('./routes/auth.routes');
const errorMiddleware = require('./middleware/error.middleware');

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Statyczne pliki frontend */
app.use(express.static(path.join(__dirname, 'public')));

/* API Routes */
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/projects', projectRoutes);

/* Obsługa błędów */
app.use(errorMiddleware);

module.exports = app;