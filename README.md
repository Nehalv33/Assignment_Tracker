# College Assignment & Deadline Tracker

A full-stack MERN application to help students track their college assignments, featuring modern, dynamic design.

## Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas account

## Setup Instructions

### 1. MongoDB Setup
You can use MongoDB locally or MongoDB Atlas (cloud).

**Local Setup:**
If you have MongoDB installed locally, the server will connect to `mongodb://localhost:27017/assignment-tracker` by default. Ensure your MongoDB service is running.

**MongoDB Atlas Setup:**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new cluster.
3. In "Database Access", create a user with a password.
4. In "Network Access", add `0.0.0.0/0` (allow access from anywhere) or your current IP address.
5. In "Clusters", click "Connect" -> "Connect your application". Copy the connection string.
6. Replace `<password>` with your database user password and `<dbname>` with your desired database name.
7. Open `backend/.env` and update `MONGODB_URI` with your connection string.

### 2. Backend Setup
Open a terminal in the project root:
```bash
cd backend
npm install
npm run dev
```
*(Note: You can add `"dev": "nodemon server.js"` to `backend/package.json` scripts, or just run `node server.js`)*

### 3. Frontend Setup
Open a new terminal in the project root:
```bash
cd frontend
npm install
npm run dev
```
Navigate to the provided localhost URL (e.g. `http://localhost:5173`) in your browser.
