# MERN Stack CRUD Application - Learning Project

A complete MERN (MongoDB, Express, React, Node.js) stack application with full CRUD (Create, Read, Update, Delete) operations. This is a beginner-friendly project to learn the MERN stack from scratch.

## 📚 What You'll Learn

- **MongoDB**: Database setup and Mongoose ODM
- **Express.js**: RESTful API creation
- **React**: Frontend UI with hooks and state management
- **Node.js**: Backend server setup
- **CRUD Operations**: Create, Read, Update, Delete functionality
- **API Integration**: Connecting frontend to backend

## 🏗️ Project Structure

```
nodetest/
├── backend/          # Node.js + Express + MongoDB
│   ├── server.js     # Main server file with API routes
│   ├── package.json  # Backend dependencies
│   └── .env          # Environment variables
├── frontend/         # React application
│   ├── src/
│   │   ├── App.js    # Main React component
│   │   ├── App.css   # Styles
│   │   └── index.js  # React entry point
│   ├── public/
│   └── package.json  # Frontend dependencies
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (installed and running)
- npm or yarn

### Step 1: Install MongoDB

**Windows (using Laragon):**
- MongoDB should already be installed with Laragon
- Make sure MongoDB service is running in Laragon

**Manual Installation:**
- Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- Or use MongoDB Atlas (cloud): [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

### Step 2: Set Up Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server (development mode with auto-reload)
npm run dev

# Or start in production mode
npm start
```

The backend will run on `http://localhost:5000`

### Step 3: Set Up Frontend

Open a **new terminal** and run:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## 📖 Understanding the Code

### Backend (Express + MongoDB)

**server.js** contains:
- **MongoDB Connection**: Connects to MongoDB database
- **Task Model**: Defines the data structure (title, description, completed)
- **API Routes**:
  - `GET /api/tasks` - Get all tasks
  - `GET /api/tasks/:id` - Get a single task
  - `POST /api/tasks` - Create a new task
  - `PUT /api/tasks/:id` - Update a task
  - `DELETE /api/tasks/:id` - Delete a task

### Frontend (React)

**App.js** contains:
- **State Management**: Uses React hooks (useState, useEffect)
- **API Calls**: Uses Axios to communicate with backend
- **CRUD Functions**:
  - `fetchTasks()` - Read all tasks
  - `createTask()` - Create new task
  - `updateTask()` - Update existing task
  - `deleteTask()` - Delete task
  - `toggleComplete()` - Toggle task completion

## 🎯 CRUD Operations Explained

### CREATE
- **Frontend**: User fills form and submits → `createTask()` function
- **Backend**: `POST /api/tasks` route receives data and saves to MongoDB
- **Result**: New task appears in the list

### READ
- **Frontend**: `fetchTasks()` called on page load
- **Backend**: `GET /api/tasks` route fetches all tasks from MongoDB
- **Result**: All tasks displayed in the UI

### UPDATE
- **Frontend**: User clicks "Edit" → form populated → `updateTask()` on submit
- **Backend**: `PUT /api/tasks/:id` route updates task in MongoDB
- **Result**: Task updated in the list

### DELETE
- **Frontend**: User clicks "Delete" → `deleteTask()` function
- **Backend**: `DELETE /api/tasks/:id` route removes task from MongoDB
- **Result**: Task removed from the list

## 🔧 Configuration

### MongoDB Connection

Edit `backend/.env` to change MongoDB connection:
```
MONGODB_URI=mongodb://localhost:27017/mern_tasks
```

For MongoDB Atlas (cloud), use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_tasks
```

### API URL

If your backend runs on a different port, update `frontend/src/App.js`:
```javascript
const API_URL = 'http://localhost:5000/api/tasks';
```

## 🎨 Features

- ✅ Create tasks with title and description
- ✅ View all tasks
- ✅ Edit existing tasks
- ✅ Delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Beautiful, modern UI
- ✅ Responsive design (works on mobile)
- ✅ Real-time updates

## 📝 Learning Path

1. **Start with Backend**: Understand how Express routes work
2. **Learn MongoDB**: See how data is stored and retrieved
3. **Explore Frontend**: Understand React state and API calls
4. **Connect the Dots**: See how frontend and backend communicate
5. **Experiment**: Try adding new features like:
   - Task categories/tags
   - Due dates
   - Search functionality
   - User authentication

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check the connection string in `.env`
- Verify MongoDB is accessible on port 27017

**CORS Error:**
- Backend has CORS enabled, but if issues persist, check the `cors()` middleware in `server.js`

**Port Already in Use:**
- Change the PORT in `backend/.env` or kill the process using that port

## 📚 Next Steps

After mastering this project, try:
- Adding user authentication (JWT)
- Implementing pagination
- Adding file uploads
- Using Redux for state management
- Deploying to Heroku/Vercel

## 🤝 Contributing

This is a learning project. Feel free to experiment and modify it!

## 📄 License

This project is open source and available for learning purposes.

---

**Happy Learning! 🚀**

