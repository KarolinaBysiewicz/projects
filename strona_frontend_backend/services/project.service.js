const db = require('../config/db');

// Pobierz wszystkie projekty użytkownika
exports.getAllProjects = (userId) => {
  return new Promise((resolve, reject) => {
    db.all(
      "SELECT * FROM projects WHERE user_id = ?",
      [userId],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

// Pobierz projekt po ID
exports.getProjectById = (id, userId) => {
  return new Promise((resolve, reject) => {
    db.get(
      "SELECT * FROM projects WHERE id = ? AND user_id = ?",
      [id, userId],
      (err, row) => {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
};

// Dodaj nowy projekt
exports.createProject = ({ name, description, userId }) => {
  return new Promise((resolve, reject) => {
    db.run(
      "INSERT INTO projects (name, description, user_id) VALUES (?, ?, ?)",
      [name, description, userId],
      function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, name, description, userId });
      }
    );
  });
};

// Edytuj projekt
exports.updateProject = (id, userId, { name, description }) => {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE projects SET name = ?, description = ? WHERE id = ? AND user_id = ?",
      [name, description, id, userId],
      function(err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ id, name, description, userId });
      }
    );
  });
};

// Usuń projekt
exports.deleteProject = (id, userId) => {
  return new Promise((resolve, reject) => {
    db.run(
      "DELETE FROM projects WHERE id = ? AND user_id = ?",
      [id, userId],
      function(err) {
        if (err) reject(err);
        else if (this.changes === 0) resolve(null);
        else resolve({ message: "Usunięto projekt" });
      }
    );
  });
};