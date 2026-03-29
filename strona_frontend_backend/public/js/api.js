const API_URL = 'http://localhost:3000/api';

/* =========================
   AUTH
========================= */

async function registerUser(data) {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    return response.json();
}

async function loginUser(data) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    return response.json();
}

/* =========================
   TASKS
========================= */

async function getTasks(userId) {
    const response = await fetch(`${API_URL}/tasks?userId=${userId}`);
    return response.json();
}

async function createTask(task) {
    const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    });
    return response.json();
}

async function updateTask(id, task) {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    });
    return response.json();
}

async function deleteTask(id) {

    const userId = localStorage.getItem('userId');

    const response = await fetch(
        `${API_URL}/tasks/${id}?userId=${userId}`,
        {
            method: 'DELETE'
        }
    );

    if (!response.ok) {
        alert("Nie udało się usunąć zadania");
    }
}

/* =========================
   PROJECTS
========================= */

async function getProjects(userId) {
    const response = await fetch(`${API_URL}/projects?userId=${userId}`);
    return response.json();
}

async function createProject(project) {
    const response = await fetch(`${API_URL}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project)
    });
    return response.json();
}

async function updateProject(id, project) {
    const response = await fetch(`${API_URL}/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project)
    });
    return response.json();
}


async function deleteProject(id) {

    const userId = localStorage.getItem('userId');

    const response = await fetch(
        `${API_URL}/projects/${id}?userId=${userId}`,
        {
            method: 'DELETE'
        }
    );

    if (!response.ok) {
        alert("Nie udało się usunąć projektu");
    }
}