// server.js - Express server with REST API endpoints
const express = require('express');
const cors = require('cors');
const {
  initializeDatabase,
  getAllTasks,
  addTask,
  deleteTask
} = require('./database');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(express.json()); // Parse JSON request bodies

// Initialize the database when server starts
initializeDatabase();

// ==================== API ENDPOINTS ====================

// GET /tasks - Retrieve all tasks
app.get('/tasks', (req, res) => {
  try {
    const tasks = getAllTasks();
    res.json({
      success: true,
      data: tasks
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch tasks'
    });
  }
});

// POST /tasks - Create a new task
app.post('/tasks', (req, res) => {
  try {
    const { title, description } = req.body;

    // Validate input
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Task title is required'
      });
    }

    // Add task to database
    const taskId = addTask(title.trim(), description?.trim() || '');

    res.status(201).json({
      success: true,
      data: {
        id: taskId,
        title: title.trim(),
        description: description?.trim() || ''
      }
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create task'
    });
  }
});

// DELETE /tasks/:id - Delete a task by ID
app.delete('/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID is a number
    const taskId = parseInt(id, 10);
    if (isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid task ID'
      });
    }

    // Delete task from database
    const changes = deleteTask(taskId);

    if (changes === 0) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete task'
    });
  }
});

// Health check endpoint (optional but useful)
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/tasks`);
});
