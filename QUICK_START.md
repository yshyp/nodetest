# ⚡ Quick Start Guide - MERN CRUD App

## 🚀 Run the Project (3 Steps)

### Step 1: Start MongoDB
- Open Laragon
- Click "Start All" (MongoDB should be running)

### Step 2: Start Backend
```bash
cd backend
npm install          # First time only
npm run dev          # Starts server on port 5000
```

**✅ Look for:** `✅ Connected to MongoDB` and `🚀 Server running on http://localhost:5000`

### Step 3: Start Frontend
```bash
# Open NEW terminal window
cd frontend
npm install          # First time only
npm start            # Starts React app on port 3000
```

**✅ Look for:** Browser opens to `http://localhost:3000`

---

## 📍 URLs

- **Frontend (Your App):** `http://localhost:3000`
- **Backend API:** `http://localhost:5000`
- **API Endpoint:** `http://localhost:5000/api/tasks`

---

## 🎯 What Each Part Does

| Component | Purpose | Port |
|-----------|---------|------|
| **MongoDB** | Stores your data | 27017 |
| **Express** | API server (backend) | 5000 |
| **React** | User interface (frontend) | 3000 |
| **Node.js** | Runs the backend | - |

---

## 🔄 CRUD Operations Flow

### CREATE Task
1. Fill form → Click "Create Task"
2. Frontend sends `POST /api/tasks`
3. Backend saves to MongoDB
4. Task appears in list

### READ Tasks
1. Page loads automatically
2. Frontend sends `GET /api/tasks`
3. Backend fetches from MongoDB
4. Tasks display in list

### UPDATE Task
1. Click "Edit" → Modify → Click "Update"
2. Frontend sends `PUT /api/tasks/:id`
3. Backend updates MongoDB
4. Task updates in list

### DELETE Task
1. Click "Delete" → Confirm
2. Frontend sends `DELETE /api/tasks/:id`
3. Backend removes from MongoDB
4. Task disappears from list

---

## 🐛 Quick Fixes

**Backend won't start?**
- Check MongoDB is running
- Check port 5000 is free
- Verify `.env` file exists

**Frontend won't start?**
- Check port 3000 is free
- Run `npm install` again
- Check for missing modules

**Tasks not showing?**
- Check backend is running
- Check MongoDB connection
- Open browser DevTools (F12) → Network tab

---

## 📂 Key Files

- `backend/server.js` - All API routes
- `frontend/src/App.js` - Main React component
- `backend/.env` - Configuration (PORT, MONGODB_URI)

---

## 🎓 Learn More

See `STEP_BY_STEP_GUIDE.md` for detailed explanations!


