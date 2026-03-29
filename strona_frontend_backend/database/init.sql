PRAGMA foreign_keys = ON;

-- Tabela użytkowników
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
);

-- Tabela projektów
CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    user_id INTEGER NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela zadań
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    due_date TEXT,
    priority TEXT CHECK(priority IN ('low','medium','high')),
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending','in progress','done')),
    project_id INTEGER,
    user_id INTEGER NOT NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);


-- DO TESTU 
INSERT INTO users (login, password) VALUES ('test@example.com', '12345678');
INSERT INTO projects (name, description, user_id) VALUES ('Projekt A', 'Opis projektu A', 1);
INSERT INTO tasks (title, description, status, priority, project_id, user_id) VALUES ('Zadanie 1', 'Opis zadania 1', 'pending', 'medium', 1, 1);