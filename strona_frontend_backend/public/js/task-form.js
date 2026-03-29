let taskId = null;

document.addEventListener("DOMContentLoaded", async () => {

    const userId = localStorage.getItem("userId");
    if (!userId) window.location.href = "login.html";

    const params = new URLSearchParams(window.location.search);

    taskId = params.get("id"); // jeśli edycja
    const projectId = params.get("project_id"); // jeśli nowe zadanie

    // JEŚLI EDYCJA — WYPEŁNIJ FORMULARZ
    if (taskId) {

        document.getElementById("formTitle").innerText = "Edytuj zadanie";

        const tasks = await getTasks(userId);
        const task = tasks.find(t => t.id == taskId);

        if (task) {
            document.getElementById("title").value = task.title;
            document.getElementById("description").value = task.description || "";
            document.getElementById("priority").value = task.priority;
            document.getElementById("status").value = task.status;
        }
    }

    // OBSŁUGA ZAPISU
    document.getElementById("taskForm").addEventListener("submit", async (e) => {
        e.preventDefault();

        const title = document.getElementById("title").value;
        const description = document.getElementById("description").value;
        const priority = document.getElementById("priority").value;
        const status = document.getElementById("status").value;

        if (taskId) {

    const tasks = await getTasks(userId);
    const oldTask = tasks.find(t => t.id == taskId);

    await updateTask(taskId, {
        title,
        description,
        priority,
        status,
        project_id: oldTask.project_id,
        user_id: userId,
        due_date: oldTask.due_date || null
    });
} else {
            // CREATE
            await createTask({
                title,
                description,
                priority,
                status,
                project_id: projectId,
                user_id: userId
            });
        }

        window.location.href = "dashboard.html";
    });
});