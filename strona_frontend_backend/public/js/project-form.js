document.addEventListener('DOMContentLoaded', async () => {

    const userId = localStorage.getItem('userId');
    if (!userId) window.location.href = 'login.html';

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    /* ======================
       EDYCJA PROJEKTU
    ====================== */

    if (id) {

        document.getElementById('formTitle').textContent = "Edytuj projekt";

        const projects = await getProjects(userId);
        const current = projects.find(p => p.id == id);

        if (current) {
            document.getElementById('name').value = current.name;
            document.getElementById('description').value = current.description || "";
        }
    }

    /* ======================
       ZAPIS FORMULARZA
    ====================== */

    document.getElementById('projectForm').addEventListener('submit', async (e) => {

        e.preventDefault();

        const data = {
            name: document.getElementById('name').value,
            description: document.getElementById('description').value,
            user_id: userId
        };

        try {

            if (id) {
                await updateProject(id, data);
            } else {
                await createProject(data);
            }

            window.location.href = "dashboard.html";

        } catch (err) {
            console.error(err);
            alert("Błąd zapisu projektu");
        }

    });

});