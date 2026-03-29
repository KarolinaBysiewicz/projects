const db = require('../config/db');

// GET wszystkie projekty użytkownika
exports.getAllProjects = (req, res) => {
  const userId = req.query.userId;
  if (!userId) return res.status(400).json({ error: "Brak userId" });

  db.all(
    "SELECT * FROM projects WHERE user_id = ?",
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: "Błąd serwera" });
      res.json(rows);
    }
  );
};

// GET projekt po ID
exports.getProjectById = (req, res) => {
  const userId = req.query.userId;
  const projectId = req.params.id;

  db.get(
    "SELECT * FROM projects WHERE id = ? AND user_id = ?",
    [projectId, userId],
    (err, project) => {
      if (!project) return res.status(404).json({ error: "Projekt nie istnieje" });
      res.json(project);
    }
  );
};

// POST nowy projekt
exports.createProject = (req, res) => {
  const { name, description, user_id } = req.body;
  if (!user_id) return res.status(400).json({ error: "Brak userId" });

  db.run(
    "INSERT INTO projects (name, description, user_id) VALUES (?, ?, ?)",
    [name, description, user_id],
    function (err) {
      if (err) return res.status(400).json({ error: "Błąd dodawania projektu" });
      res.status(201).json({ id: this.lastID });
    }
  );
};

// PUT edycja projektu
exports.updateProject = (req, res) => {
  const { name, description, user_id } = req.body;
  const projectId = req.params.id;

  db.run(
    "UPDATE projects SET name = ?, description = ? WHERE id = ? AND user_id = ?",
    [name, description, projectId, user_id],
    function (err) {
      if (err) return res.status(400).json({ error: "Błąd aktualizacji" });
      if (this.changes === 0) return res.status(403).json({ error: "Brak dostępu" });
      res.json({ message: "Zaktualizowano" });
    }
  );
};

// DELETE projekt
exports.deleteProject = (req, res) => {
  const userId = req.query.userId;
  const projectId = req.params.id;

  db.run(
    "DELETE FROM projects WHERE id = ? AND user_id = ?",
    [projectId, userId],
    function (err) {
      if (err) return res.status(400).json({ error: "Błąd usuwania" });
      if (this.changes === 0) return res.status(403).json({ error: "Brak dostępu" });
      res.json({ message: "Usunięto projekt" });
    }
  );
};