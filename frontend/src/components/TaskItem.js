// TaskItem.js - Component to display individual task
import React, { useState } from 'react';

function TaskItem({ task, onDelete }) {
  // State to track deletion in progress
  const [deleting, setDeleting] = useState(false);

  // Handle delete button click
  const handleDelete = async () => {
    // Ask for confirmation before deleting
    if (window.confirm('Are you sure you want to delete this task?')) {
      setDeleting(true);
      await onDelete(task.id);
      // Note: setDeleting(false) not needed as component will unmount
    }
  };

  // Format the date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-5 hover:shadow-lg transition duration-200">
      <div className="flex justify-between items-start">
        {/* Task content */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {task.title}
          </h3>

          {/* Display description if it exists */}
          {task.description && (
            <p className="text-gray-600 mb-3">
              {task.description}
            </p>
          )}

          {/* Display creation date */}
          <p className="text-sm text-gray-400">
            Created: {formatDate(task.created_at)}
          </p>
        </div>

        {/* Delete button */}
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="ml-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          title="Delete task"
        >
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
