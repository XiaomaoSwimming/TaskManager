// App.js - Main application component
import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

// API base URL - using proxy from package.json
const API_URL = '/tasks';

function App() {
  // State to store the list of tasks
  const [tasks, setTasks] = useState([]);
  // State to track loading status
  const [loading, setLoading] = useState(true);
  // State to track and display errors
  const [error, setError] = useState(null);

  // Fetch all tasks from the backend when component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  // Function to fetch all tasks from the API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_URL);
      const result = await response.json();

      if (result.success) {
        setTasks(result.data);
      } else {
        setError('Failed to fetch tasks');
      }
    } catch (err) {
      setError('Error connecting to server. Make sure the backend is running.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Function to add a new task
  const addTask = async (title, description) => {
    try {
      setError(null);
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
      });

      const result = await response.json();

      if (result.success) {
        // Refresh the task list after adding
        fetchTasks();
        return true;
      } else {
        setError(result.error || 'Failed to add task');
        return false;
      }
    } catch (err) {
      setError('Error connecting to server');
      console.error('Add task error:', err);
      return false;
    }
  };

  // Function to delete a task by ID
  const deleteTask = async (id) => {
    try {
      setError(null);
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (result.success) {
        // Refresh the task list after deleting
        fetchTasks();
      } else {
        setError(result.error || 'Failed to delete task');
      }
    } catch (err) {
      setError('Error connecting to server');
      console.error('Delete task error:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Task Manager
          </h1>
          <p className="text-gray-600">
            Organize your tasks efficiently
          </p>
        </header>

        {/* Error message display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Task form for adding new tasks */}
        <TaskForm onAddTask={addTask} />

        {/* Loading indicator */}
        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        ) : (
          /* Task list display */
          <TaskList tasks={tasks} onDeleteTask={deleteTask} />
        )}
      </div>
    </div>
  );
}

export default App;
