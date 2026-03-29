const db = require('../config/db');

// Pobierz wszystkie zadania użytkownika
exports.getAllTasks = (userId) => {
  return new Promise((resolve, reject) => {
    db.all(
      "SELECT * FROM tasks WHERE user_id = ?",
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

// Pobierz zadanie po ID
exports.getTaskById = (id, userId) => {
  return new Promise((resolve, reject) => {
    db.get(
      "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
      [id, userId],
      (err, row) => {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
};

// Dodaj nowe zadanie
exports.createTask = ({ title, description, due_date, priority, status, user_id, project_id }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO tasks (title, description, due_date, priority, status, user_id, project_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, description, due_date, priority, status || 'pending', user_id, project_id || null],
      function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, title, description, due_date, priority, status, user_id, project_id });
      }
    );
  });
};

// Edytuj zadanie
exports.updateTask = (id, user_id, { title, description, due_date, priority, status, project_id }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE tasks SET title = ?, description = ?, due_date = ?, priority = ?, status = ?, project_id = ?
       WHERE id = ? AND user_id = ?`,
      [title, description, due_date, priority, status, project_id, id, user_id],
      function(err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ id, title, description, due_date, priority, status, user_id, project_id });
      }
    );
  });
};

// Usuń zadanie
exports.deleteTask = (id, user_id) => {
  return new Promise((resolve, reject) => {
    db.run(
      "DELETE FROM tasks WHERE id = ? AND user_id = ?",
      [id, user_id],
      function(err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ message: "Usunięto zadanie" });
      }
    );
  });
};