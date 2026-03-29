const db = require('../config/db');

exports.register = (req, res) => {

    const { login, password } = req.body;

    if (!login.includes('@')) {
        return res.status(400).json({ error: "Login musi zawierać @" });
    }

    if (password.length < 8) {
        return res.status(400).json({ error: "Hasło musi mieć minimum 8 znaków" });
    }

    db.run(
        "INSERT INTO users (login, password) VALUES (?, ?)",
        [login, password],
        function (err) {

            if (err) {
                return res.status(400).json({
                    error: "Użytkownik już istnieje"
                });
            }

            res.json({
                message: "Zarejestrowano poprawnie",
                user: {
                    id: this.lastID,
                    login
                }
            });

        }
    );
};


exports.login = (req, res) => {

    const { login, password } = req.body;

    db.get(
        "SELECT * FROM users WHERE login = ? AND password = ?",
        [login, password],
        (err, user) => {

            if (!user) {
                return res.status(400).json({
                    error: "Nieprawidłowe dane logowania"
                });
            }

            res.json({
                message: "Zalogowano",
                user: {
                    id: user.id,
                    login: user.login
                }
            });

        }
    );
};