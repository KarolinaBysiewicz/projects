let currentProjectId = null;
let selectedProjectId = null;

const statusTranslations = {
    "pending": "Oczekujące",
    "in progress": "W trakcie",
    "done": "Zakończone"
};

const priorityTranslations = {
    "low": "Niski",
    "medium": "Średni",
    "high": "Wysoki"
};

document.addEventListener('DOMContentLoaded', () => {

    const userId = localStorage.getItem('userId');
    if (!userId) window.location.href = 'login.html';

    loadProjects();
    loadTasks();

    document.getElementById('logoutBtn').onclick = () => {
        localStorage.clear();
        window.location.href = 'index.html';
    };
});

/* ======================
   NAWIGACJA
====================== */

function goToProjectForm(id = null) {
    if (id)
        window.location.href = `project-form.html?id=${id}`;
    else
        window.location.href = `project-form.html`;
}

function goToTaskForm(id = null) {

    if (!currentProjectId && !id) {
        alert("Najpierw wybierz projekt");
        return;
    }

    if (id)
        window.location.href = `task-form.html?id=${id}`;
    else
        window.location.href = `task-form.html?project_id=${currentProjectId}`;
}

/* ======================
   PROJEKTY
====================== */

async function loadProjects() {

    const userId = localStorage.getItem('userId');
    const projects = await getProjects(userId);
    const tasks = await getTasks(userId);

    const list = document.getElementById('projectList');
    list.innerHTML = '';

    /* ======================
       WSZYSTKIE PROJEKTY
    ====================== */

    const allLi = document.createElement('li');
    allLi.id = 'project-all';
    allLi.classList.add('active');

    const allDone = tasks.filter(t => t.status === "done").length;
    const allCount = tasks.length;

    allLi.innerHTML = `
        <span>Wszystkie projekty</span>
        <span class="project-count">${allDone} / ${allCount}</span>
    `;

    allLi.onclick = () => {
        currentProjectId = null;
        setActiveProject('all');
        loadTasks();
        document.getElementById("tasksHeader").innerText = 'Wszystkie zadania';
        document.getElementById("projectDetails").style.display = "none";
    };

    list.appendChild(allLi);

    /* ======================
       POZOSTAŁE PROJEKTY
    ====================== */

    projects.forEach(project => {

        const projectTasks = tasks.filter(t => t.project_id == project.id);

        const doneTasks = projectTasks.filter(t => t.status === "done").length;
        const totalTasks = projectTasks.length;

        const li = document.createElement('li');
        li.id = `project-${project.id}`;

        li.innerHTML = `
            <span>${project.name}</span>
            <span class="project-count">
                ${doneTasks} / ${totalTasks}
            </span>
        `;

        li.onclick = () => {

            currentProjectId = project.id;
            setActiveProject(project.id);
            loadTasks(project.id);

            document.getElementById("tasksHeader").innerText =
                `Zadania – ${project.name}`;

            showProjectDetails(project);
        };

        list.appendChild(li);
    });
}

/* ======================
   ZADANIA
====================== */

async function loadTasks(projectId = null) {

    const userId = localStorage.getItem('userId');
    const tasks = await getTasks(userId);

    const container = document.getElementById('taskList');
    container.innerHTML = '';

    const filtered = projectId
        ? tasks.filter(t => t.project_id == projectId)
        : tasks;

    filtered.forEach(task => {

        const card = document.createElement('div');
        card.className = 'task-card';

        card.innerHTML = `
    <h3>${task.title}</h3>

    <p class="task-desc">
        ${task.description || ''}
    </p>

    <div class="task-meta">

        <div class="task-row">
            <span class="meta-label">Status:</span>
            <span class="badge status-${task.status}">
                ${statusTranslations[task.status]}
            </span>
        </div>

        <div class="task-row">
            <span class="meta-label">Priorytet:</span>
            <span class="badge priority-${task.priority}">
                ${priorityTranslations[task.priority]}
            </span>
        </div>

    </div>

    <div class="task-actions">
        <button onclick="goToTaskForm(${task.id})"
            class="btn-outline small">
            Edytuj
        </button>

        <button onclick="handleDeleteTask(${task.id})"
            class="btn-danger small">
            Usuń
        </button>
    </div>
`;

        container.appendChild(card);
    });
}

/* ======================
   PODŚWIETLENIE PROJEKTU
====================== */

function setActiveProject(projectId) {

    document.querySelectorAll('#projectList li').forEach(li => {
        li.classList.remove('active');
    });

    if (projectId === 'all') {
        document.getElementById('project-all').classList.add('active');
    } else {
        const activeElement = document.getElementById(`project-${projectId}`);
        if (activeElement) {
            activeElement.classList.add('active');
        }
    }
}

function showProjectDetails(project) {

    document.getElementById("projectDetails").style.display = "block";
    document.getElementById("projectTitle").innerText = project.name;
    document.getElementById("projectDescription").innerText =
        project.description || "Brak opisu projektu";

    document.getElementById("editProjectBtn").onclick = () => {
        goToProjectForm(project.id);
    };

    document.getElementById("deleteProjectBtn").onclick = async () => {
        const confirmDelete = confirm("Czy na pewno chcesz usunąć ten projekt?");
        if (!confirmDelete) return;

        await deleteProject(project.id);

        currentProjectId = null;
        loadProjects();
        loadTasks();
        document.getElementById("tasksHeader").innerText =
            "Wszystkie zadania";
    };
}


async function handleDeleteTask(taskId) {

    const confirmDelete = confirm("Czy na pewno chcesz usunąć to zadanie?");
    if (!confirmDelete) return;

    await deleteTask(taskId);

    loadTasks(currentProjectId);
    loadProjects();
}