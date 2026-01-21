# TaskManager

A full-stack task management application with a React frontend and Node.js/Express backend.

## Features

- ✅ Add new tasks with title and description
- ✅ View all tasks in a clean, organized interface
- ✅ Delete tasks with confirmation
- ✅ Persistent storage using SQLite database
- ✅ Responsive design with Tailwind CSS
- ✅ RESTful API architecture

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **SQLite** (better-sqlite3) - Local database for data persistence
- **CORS** - Cross-Origin Resource Sharing middleware

### Frontend
- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **React Scripts** - Build tooling

## Project Structure

```
TaskManager/
├── backend/
│   ├── server.js          # Express server with API endpoints
│   ├── database.js        # SQLite database setup and queries
│   ├── package.json       # Backend dependencies
│   ├── .gitignore
│   └── tasks.db           # SQLite database file (created on first run)
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js    # Form to add new tasks
│   │   │   ├── TaskList.js    # List container component
│   │   │   └── TaskItem.js    # Individual task display
│   │   ├── App.js         # Main application component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Tailwind CSS imports
│   ├── package.json       # Frontend dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   ├── postcss.config.js  # PostCSS configuration
│   └── .gitignore
└── README.md              # This file
```

## API Endpoints

| Method | Endpoint       | Description              |
|--------|---------------|--------------------------|
| GET    | /tasks        | Retrieve all tasks       |
| POST   | /tasks        | Create a new task        |
| DELETE | /tasks/:id    | Delete a task by ID      |

### Example API Usage

**GET /tasks**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Complete project",
      "description": "Finish the TaskManager app",
      "created_at": "2026-01-16 10:30:00"
    }
  ]
}
```

**POST /tasks**
```json
// Request body
{
  "title": "New task",
  "description": "Task description"
}

// Response
{
  "success": true,
  "data": {
    "id": 2,
    "title": "New task",
    "description": "Task description"
  }
}
```

**DELETE /tasks/:id**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

## Installation and Setup

### Prerequisites

- **Node.js** (v14 or higher recommended)
- **npm** (comes with Node.js)

### Step 1: Clone or Download the Project

If you haven't already, download or clone this project to your local machine.

### Step 2: Install Backend Dependencies

Open a terminal and navigate to the backend folder:

```bash
cd TaskManager/backend
npm install
```

This will install:
- express
- cors
- better-sqlite3

### Step 3: Install Frontend Dependencies

Open another terminal and navigate to the frontend folder:

```bash
cd TaskManager/frontend
npm install
```

This will install:
- react
- react-dom
- react-scripts
- tailwindcss
- autoprefixer
- postcss

### Step 4: Start the Backend Server

In the backend terminal, run:

```bash
npm start
```

The backend server will start on **http://localhost:5000**

You should see:
```
Database initialized successfully
Server is running on http://localhost:5000
API endpoints available at http://localhost:5000/tasks
```

### Step 5: Start the Frontend Development Server

In the frontend terminal, run:

```bash
npm start
```

The React app will start on **http://localhost:3000** and should automatically open in your browser.

### Step 6: Use the Application

1. The frontend will automatically connect to the backend API
2. Add tasks using the form
3. View all your tasks in the list below
4. Delete tasks by clicking the "Delete" button

## Development Tips

### Backend Development

- The backend uses **nodemon** for auto-reloading during development:
  ```bash
  npm run dev
  ```

- The SQLite database file `tasks.db` is created automatically in the backend folder
- Database schema is initialized automatically on first run

### Frontend Development

- The frontend uses React Scripts with hot-reloading enabled by default
- Tailwind CSS is configured and ready to use
- API calls use the proxy configured in `package.json` to avoid CORS issues

## Building for Production

### Build the Frontend

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `frontend/build` folder.

### Serve the Production Build

You can serve the built frontend using the backend:

1. Install a static file server package in the backend:
   ```bash
   cd backend
   npm install express
   ```

2. Modify `server.js` to serve static files (add this before your routes):
   ```javascript
   app.use(express.static(path.join(__dirname, '../frontend/build')));
   ```

3. Start the backend and access the app at http://localhost:5000

## Troubleshooting

### Port Already in Use

If port 5000 or 3000 is already in use:

**Backend:** Set a different port
```bash
PORT=5001 npm start
```

**Frontend:** You'll be prompted to use a different port automatically

### Database Errors

If you encounter database errors, delete `tasks.db` and restart the backend to recreate it.

### CORS Errors

Make sure both frontend and backend are running. The frontend proxy should handle CORS automatically during development.

## License

MIT License - feel free to use this project for learning and development.

## Author

Built with ❤️ using React, Node.js, Express, and SQLite.
