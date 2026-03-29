TaskFlow – System zarządzania zadaniami i projektami

---

Uruchomienie projektu

1. Instalacja zależności:
npm install

2. Uruchomienie serwera:
npm start

Serwer działa na:
http://localhost:3000

---

Schemat bazy danych:

```
+------------------+
|      USERS       |
+------------------+
| id (PK)          |
| login (UNIQUE)   |
| password         |
+------------------+
          |
          | 1
          |
          | N
+------------------+
|     PROJECTS     |
+------------------+
| id (PK)          |
| name             |
| description      |
| user_id (FK)     |
+------------------+
          |
          | 1
          |
          | N
+------------------+
|      TASKS       |
+------------------+
| id (PK)          |
| title            |
| description      |         
| priority         |
| status           |
| project_id (FK)  |
| user_id (FK)     |
+------------------+
```

---

Opis projektu

TaskFlow to aplikacja webowa do zarządzania projektami oraz zadaniami.

Aplikacja umożliwia:
- Rejestrację i logowanie użytkownika  
- Tworzenie, edycję i usuwanie projektów  
- Tworzenie, edycję i usuwanie zadań  
- Przypisywanie zadań do projektów  
- Filtrowanie zadań według projektów  
- Śledzenie postępu realizacji zadań (status + priorytet)  
- Responsywny i czytelny interfejs użytkownika  

---

Frontend:
- HTML5  
- CSS3  
- JavaScript (Fetch API)  

Backend:
- Node.js  
- Express.js  
- SQLite  

Dodatkowe biblioteki:
- dotenv  
- cors  
- express-validator  
- sqlite3  

---

Struktura projektu

```
projekt2/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── auth.controller.js
│   ├── projects.controller.js
│   └── tasks.controller.js
│
├── services/
│   |── task.service.js
|   ├── project.service.js
│
├── routes/
│   ├── auth.routes.js
│   ├── projects.routes.js
│   └── tasks.routes.js
│
├── middleware/
│   ├── error.middleware.js
│   └── validation.middleware.js
│
├── validators/
|   ├── project.validator.js
│   └── task.validator.js
│
├── database/
│   └── init.sql
│
├── public/
│   ├── css/
|   |     ├── style.css
│   ├── js/
|   |     ├── api.js
|   |     ├── auth.js
|   |     ├── dashboard.js
|   |     ├── project_form.js
|   |     ├── task_form.js
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── project-form.html
│   └── task-form.html
│
├── app.js
├── server.js
└── package.json
```

---

Funkcjonalności systemu

Autoryzacja
- Rejestracja użytkownika  
- Logowanie użytkownika  
- Prosta walidacja danych  

Reguły:
- Login musi zawierać znak @  
- Hasło musi mieć minimum 8 znaków  

---

Projekty
- Dodawanie projektów  
- Edycja projektów  
- Usuwanie projektów  
- Opis projektu  
- Licznik postępu zadań  

---

Zadania
- Dodawanie zadań  
- Edycja zadań  
- Usuwanie zadań  
- Status zadania  
- Priorytet zadania  

---

Obsługa błędów

Projekt zawiera:
- middleware obsługi błędów  
- try/catch w kontrolerach  
- walidację danych wejściowych  

---
