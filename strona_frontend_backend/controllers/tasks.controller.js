const taskService = require('../services/task.service');

/* GET wszystkie zadania */
exports.getAllTasks = async (req, res, next) => {
  try {

    const user_id = req.query.userId;

    if (!user_id)
      return res.status(400).json({ error: "Brak user_id" });

    const tasks = await taskService.getAllTasks(user_id);
    res.json(tasks);

  } catch (err) {
    next(err);
  }
};


/* GET task po ID */
exports.getTaskById = async (req, res, next) => {
  try {

    const user_id = req.query.userId;

    const task = await taskService.getTaskById(
        req.params.id,
        user_id
    );

    if (!task)
      return res.status(404).json({ error: "Zadanie nie istnieje" });

    res.json(task);

  } catch (err) {
    next(err);
  }
};


/* CREATE */
exports.createTask = async (req, res, next) => {
  try {

    if (!req.body.user_id)
      return res.status(400).json({ error: "Brak user_id" });

    const newTask = await taskService.createTask(req.body);
    res.status(201).json(newTask);

  } catch (err) {
    next(err);
  }
};


/* UPDATE */
exports.updateTask = async (req, res, next) => {
  try {

    const result = await taskService.updateTask(
        req.params.id,
        req.body.user_id,
        req.body
    );

    if (!result)
      return res.status(403).json({ error: "Brak dostępu" });

    res.json(result);

  } catch (err) {
    next(err);
  }
};


/* DELETE */
exports.deleteTask = async (req, res, next) => {
  try {

    const result = await taskService.deleteTask(
        req.params.id,
        req.query.userId
    );

    if (!result)
      return res.status(403).json({ error: "Brak dostępu" });

    res.json(result);

  } catch (err) {
    next(err);
  }
};