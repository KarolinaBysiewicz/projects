document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const errorMessage = document.getElementById('errorMessage');

    /* =========================
       LOGIN
    ========================= */

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const login = document.getElementById('login').value.trim();
            const password = document.getElementById('password').value.trim();

            
            if (!login.includes('@')) {
                errorMessage.textContent = 'Email musi zawierać znak @';
                return;
            }

            if (password.length < 8) {
                errorMessage.textContent = 'Hasło musi mieć minimum 8 znaków';
                return;
            }

            try {
                const data = await loginUser({ login, password });

                if (data.error) {
                    errorMessage.textContent = data.error;
                } else {
                    
                    localStorage.setItem('userId', data.user.id);
                    localStorage.setItem('userLogin', data.user.login);

                    window.location.href = 'dashboard.html';
                }

            } catch (err) {
                errorMessage.textContent = 'Błąd połączenia z serwerem';
            }
        });
    }

    /* =========================
       REGISTER
    ========================= */

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const login = document.getElementById('login').value.trim();
            const password = document.getElementById('password').value.trim();

            if (!login.includes('@')) {
                errorMessage.textContent = 'Email musi zawierać znak @';
                return;
            }

            if (password.length < 8) {
                errorMessage.textContent = 'Hasło musi mieć minimum 8 znaków';
                return;
            }

            try {
                const data = await registerUser({ login, password });

                if (data.error) {
                    errorMessage.textContent = data.error;
                } else {
                    alert('Rejestracja zakończona sukcesem!');
                    window.location.href = 'login.html';
                }

            } catch (err) {
                errorMessage.textContent = 'Błąd połączenia z serwerem';
            }
        });
    }

});