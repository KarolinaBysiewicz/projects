const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// ścieżka do bazy
const dbPath = path.join(__dirname, '../database/database.db');

// tworzymy połączenie
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Błąd połączenia z bazą:', err.message);
  } else {
    console.log('Połączono z bazą SQLite');

    // włączamy foreign keys
    db.run('PRAGMA foreign_keys = ON');

    // inicjalizacja bazy z pliku init.sql
    const initSql = fs.readFileSync(
      path.join(__dirname, '../database/init.sql'),
      'utf8'
    );

    db.exec(initSql, (err) => {
      if (err) {
        console.error('Błąd inicjalizacji bazy:', err.message);
      } else {
        console.log('Baza zainicjalizowana poprawnie');
      }
    });
  }
});

module.exports = db;