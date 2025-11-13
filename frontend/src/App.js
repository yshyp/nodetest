import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// API base URL - points to our Express backend
const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  // State management
  const [tasks, setTasks] = useState([]); // Array to store all tasks
  const [task, setTask] = useState({ title: '', description: '', completed: false }); // Current task being edited/created
  const [editing, setEditing] = useState(false); // Track if we're editing or creating
  const [loading, setLoading] = useState(false); // Loading state

  // Fetch all tasks when component mounts (READ operation)
  useEffect(() => {
    fetchTasks();
  }, []);

  // Function to fetch all tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      alert('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  // Function to create a new task (CREATE operation)
  const createTask = async (e) => {
    e.preventDefault();
    
    if (!task.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    try {
      const response = await axios.post(API_URL, task);
      setTasks([response.data, ...tasks]); // Add new task to the beginning
      setTask({ title: '', description: '', completed: false }); // Reset form
      alert('Task created successfully!');
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Failed to create task');
    }
  };

  // Function to update an existing task (UPDATE operation)
  const updateTask = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(`${API_URL}/${task._id}`, task);
      setTasks(tasks.map(t => t._id === task._id ? response.data : t));
      setTask({ title: '', description: '', completed: false });
      setEditing(false);
      alert('Task updated successfully!');
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task');
    }
  };

  // Function to delete a task (DELETE operation)
  const deleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
      alert('Task deleted successfully!');
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('Failed to delete task');
    }
  };

  // Function to populate form with task data for editing
  const editTask = (taskToEdit) => {
    setTask(taskToEdit);
    setEditing(true);
  };

  // Function to cancel editing
  const cancelEdit = () => {
    setTask({ title: '', description: '', completed: false });
    setEditing(false);
  };

  // Function to toggle task completion status
  const toggleComplete = async (taskToToggle) => {
    try {
      const updatedTask = { ...taskToToggle, completed: !taskToToggle.completed };
      const response = await axios.put(`${API_URL}/${taskToToggle._id}`, updatedTask);
      setTasks(tasks.map(t => t._id === taskToToggle._id ? response.data : t));
    } catch (error) {
      console.error('Error toggling task:', error);
      alert('Failed to update task');
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>📝 MERN Task Manager</h1>
        <p className="subtitle">Learn MERN Stack with CRUD Operations</p>

        {/* Task Form */}
        <div className="form-container">
          <h2>{editing ? 'Edit Task' : 'Create New Task'}</h2>
          <form onSubmit={editing ? updateTask : createTask}>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={task.title}
                onChange={(e) => setTask({ ...task, title: e.target.value })}
                placeholder="Enter task title"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={task.description}
                onChange={(e) => setTask({ ...task, description: e.target.value })}
                placeholder="Enter task description"
                rows="3"
              />
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={(e) => setTask({ ...task, completed: e.target.checked })}
                />
                Completed
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editing ? 'Update Task' : 'Create Task'}
              </button>
              {editing && (
                <button type="button" onClick={cancelEdit} className="btn btn-secondary">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Tasks List */}
        <div className="tasks-container">
          <h2>Your Tasks ({tasks.length})</h2>
          
          {loading ? (
            <p className="loading">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="no-tasks">No tasks yet. Create your first task above! 🎉</p>
          ) : (
            <div className="tasks-list">
              {tasks.map((taskItem) => (
                <div key={taskItem._id} className={`task-card ${taskItem.completed ? 'completed' : ''}`}>
                  <div className="task-header">
                    <h3>{taskItem.title}</h3>
                    <span className={`status-badge ${taskItem.completed ? 'completed' : 'pending'}`}>
                      {taskItem.completed ? '✓ Done' : '○ Pending'}
                    </span>
                  </div>
                  
                  {taskItem.description && (
                    <p className="task-description">{taskItem.description}</p>
                  )}
                  
                  <div className="task-footer">
                    <small className="task-date">
                      Created: {new Date(taskItem.createdAt).toLocaleDateString()}
                    </small>
                    <div className="task-actions">
                      <button
                        onClick={() => toggleComplete(taskItem)}
                        className="btn btn-small btn-toggle"
                      >
                        {taskItem.completed ? 'Mark Pending' : 'Mark Complete'}
                      </button>
                      <button
                        onClick={() => editTask(taskItem)}
                        className="btn btn-small btn-edit"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTask(taskItem._id)}
                        className="btn btn-small btn-delete"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

