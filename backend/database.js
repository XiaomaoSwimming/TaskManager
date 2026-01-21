// database.js - SQLite database setup and initialization
const Database = require('better-sqlite3');
const path = require('path');

// Create or open the SQLite database file
const db = new Database(path.join(__dirname, 'tasks.db'));

// Initialize the database schema
// Create the tasks table if it doesn't exist
function initializeDatabase() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.exec(createTableQuery);
  console.log('Database initialized successfully');
}

// Get all tasks from the database
function getAllTasks() {
  const query = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC');
  return query.all();
}

// Add a new task to the database
function addTask(title, description) {
  const query = db.prepare('INSERT INTO tasks (title, description) VALUES (?, ?)');
  const result = query.run(title, description);
  return result.lastInsertRowid;
}

// Delete a task by its ID
function deleteTask(id) {
  const query = db.prepare('DELETE FROM tasks WHERE id = ?');
  const result = query.run(id);
  return result.changes; // Returns number of rows deleted (0 or 1)
}

// Get a single task by ID (optional helper function)
function getTaskById(id) {
  const query = db.prepare('SELECT * FROM tasks WHERE id = ?');
  return query.get(id);
}

// Export all database functions
module.exports = {
  initializeDatabase,
  getAllTasks,
  addTask,
  deleteTask,
  getTaskById
};
