# Project Overview

* **Project name:** College Assignment & Deadline Tracker
* **Purpose of the application:** A full-stack MERN application to help students track their college assignments, featuring modern, dynamic design, and Role-Based Access Control for teachers and students.
* **Main features:**
  * User Authentication (Login / Register)
  * Role-Based Access Control (Teacher / Student)
  * Assignment Management (Teachers can Create, Read, Update, Delete)
  * Submissions System (Students can submit to assignments, Teachers can review submissions)
* **Tech stack used:** 
  * Frontend: React 19, Vite, React Router, Axios, Lucide React
  * Backend: Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs
* **Environment details:** Node.js, Local MongoDB or MongoDB Atlas. Configured via `.env` files.

# Folder Structure

* `backend/` → Contains the Node.js/Express server and REST API logic
  * `backend/models/` → Mongoose database schemas (User, Assignment, Submission)
  * `backend/routes/` → API endpoint definitions (auth, assignments, submissions)
  * `backend/middleware/` → Custom middleware (e.g., JWT auth verification)
* `frontend/` → Contains the Vite/React application
  * `frontend/src/components/` → Reusable UI components (AssignmentList, AssignmentForm, PrivateRoute, etc.)
  * `frontend/src/pages/` → Route-level pages (Login, Register, Dashboard)
  * `frontend/src/context/` → React context for global state (AuthContext)
  * `frontend/src/assets/` → Static assets like images and icons

# Application Flow

* **Authentication flow:** Users register/login via `/api/auth` endpoints. The backend issues a JWT. The frontend stores this JWT and user context using `AuthContext`. Protected routes are guarded by a `PrivateRoute` component that checks for authentication.
* **Routing flow:** Handled by React Router. Public routes include `/login` and `/register`. The main `/` route acts as a protected Dashboard.
* **API communication:** Frontend uses Axios to communicate with the backend. Authenticated requests include the JWT in the `Authorization: Bearer <token>` header.
* **State management:** React's Context API (`AuthContext`) manages global authentication state. Local component state (`useState`) handles data fetching and form states.
* **Important business logic:**
  * **RBAC:** Backend routes check `req.user.role`. Only teachers can modify assignments or view all submissions. Students can only submit to assignments and view their own submissions.

# Setup Instructions

* **Installation commands:**
  * Backend: `cd backend && npm install`
  * Frontend: `cd frontend && npm install`
* **Environment variable setup:**
  * Create `backend/.env` with `MONGODB_URI=<your_connection_string>` and `JWT_SECRET=<your_secret_key>`.
* **Run commands:**
  * Backend: `cd backend && npm run dev` (or `node server.js`)
  * Frontend: `cd frontend && npm run dev`
* **Build commands:**
  * Frontend: `cd frontend && npm run build`
* **Testing commands:** No specific test runner configured yet.

# Coding Standards

* **Naming conventions:** CamelCase for variables/functions, PascalCase for React Components and Mongoose Models.
* **Branch naming:** Standard Git flow (e.g., `main`, `feature/`, `bugfix/`).
* **Commit message format:** Clear, descriptive commit messages indicating the component/feature changed.
* **Component structure:** Functional components utilizing React Hooks.
* **File organization standards:** Feature-based routing and centralized contexts/services.

# Current Features

* **User Authentication:** 
  * Description: Secure registration and login using JWT.
  * Related files: `backend/routes/auth.js`, `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx`
  * APIs used: `/api/auth/register`, `/api/auth/login`
* **Role-Based Access Control:** 
  * Description: Differentiation between Teacher and Student roles.
  * Related files: `backend/models/User.js`, `backend/routes/assignments.js`, `backend/routes/submissions.js`
* **Assignment Management:**
  * Description: CRUD operations for assignments, restricted to teachers.
  * Related files: `backend/routes/assignments.js`, `frontend/src/components/AssignmentForm.jsx`
  * APIs used: `/api/assignments`
* **Submission System:**
  * Description: Students can submit work, teachers can review them.
  * Related files: `backend/routes/submissions.js`, `backend/models/Submission.js`
  * APIs used: `/api/submissions`

# Work In Progress

* Front-end UI integration for the new submissions system (connecting student submission forms to the backend endpoints).
* Enhancing dashboard view to display submissions for teachers.

# Pending Tasks / TODO

- [x] Complete frontend UI for students to submit assignments.
- [x] Complete frontend UI for teachers to view student submissions.
- [ ] Add loading states and error handling feedback in the UI for all API requests.
- [ ] Implement token refresh or robust token expiration handling.

# API Documentation

* **Auth:**
  * `POST /api/auth/register` - Register a new user (email, password, accessCode for teacher)
  * `POST /api/auth/login` - Authenticate user and get token
  * `GET /api/auth/me` - Get logged-in user profile (Protected)
* **Assignments:**
  * `GET /api/assignments` - Get assignments (Protected, Teachers see only their own, Students see all)
  * `POST /api/assignments` - Create assignment (Teacher Only)
  * `PUT /api/assignments/:id` - Update assignment (Teacher Only)
  * `DELETE /api/assignments/:id` - Delete assignment (Teacher Only)
* **Submissions:**
  * `POST /api/submissions` - Submit an assignment (Student Only)
  * `GET /api/submissions/:assignmentId` - View all submissions for an assignment (Teacher Only)
  * `GET /api/submissions/student/me` - View own submission history (Student Only)

# Dependencies

* **Frontend:**
  * `react`, `react-dom`: Core UI library.
  * `react-router-dom`: Client-side routing.
  * `axios`: Promise-based HTTP client for API requests.
  * `lucide-react`: Icon set.
  * `date-fns`: Modern JavaScript date utility library.
* **Backend:**
  * `express`: Web framework for Node.js.
  * `mongoose`: MongoDB object modeling tool.
  * `jsonwebtoken`: For securely transmitting information between parties as a JSON object (auth).
  * `bcryptjs`: Library to help hash passwords.
  * `cors`: Middleware to enable Cross-Origin Resource Sharing.
  * `dotenv`: Loads environment variables from a `.env` file.

# Known Issues

* JWT tokens currently have a long expiry (5 days) without a refresh mechanism.

# Recent Updates

## 2026-05-07
* Disabled Resubmissions: Students who have already submitted an assignment will see a disabled "✅ Submitted" button, preventing duplicate submissions.
* Dashboard UI Distinctness: The header now explicitly states "Teacher Dashboard" or "Student Dashboard" with corresponding badges and unique gradient styling to clearly differentiate roles.
* Implemented Teacher Assignment Privacy: Teachers now only see the assignments they created on their dashboard. Students continue to see all assignments.
* Added Teacher Submissions View: Teachers can now click a "View Submissions" icon on assignment cards to open a modal listing all student submissions with clickable links.
* Added Student Submission UI: Students can now click a "Submit" button on assignment cards to open a large, responsive modal where they can paste submission links (Google Drive, GitHub, etc).
* Implemented Teacher Access Code mechanism during registration. Only users with the secret environment variable code can register as teachers.
* Implemented Frontend Role-Based Access Control: Students can no longer see the "Add Assignment" button or the "Edit/Delete" icons on assignment cards. The UI is strictly tailored to the user's role.

## 2026-03-11
* Added Role-Based Access Control distinguishing between 'teacher' and 'student'.
* Implemented Submission endpoints (`backend/routes/submissions.js`) for students to submit work and teachers to review.
* Updated Assignment routes to restrict creation/modification to teachers.

# Git Workflow

* **Main branches:** `main` (production-ready code).
* **PR process:** Feature branches merged into main via Pull Requests (recommended).
* **Merge strategy:** Squash and merge or standard merge commits.
* **Deployment flow:** Currently local; frontend can be deployed to Vercel/Netlify, backend to Render/Heroku.

# AI Context Section

* **Project architecture summary:** A standard decoupled MERN stack application. The React frontend interacts with an Express REST API. Authentication is stateless using JWTs passed in headers.
* **Important files:** 
  * `backend/server.js` (Backend entry point and middleware config)
  * `frontend/src/App.jsx` (Frontend routing and layout structure)
  * `backend/models/*` (Database schema definitions)
* **Entry points:** `backend/server.js`, `frontend/src/main.jsx`.
* **Common developer workflows:** Start database -> `npm run dev` in backend -> `npm run dev` in frontend -> Iterate on React components or Express routes.
* **Important conventions:** 
  * Always use `AuthContext` for accessing the current user and token in the frontend.
  * Always protect backend routes using the `auth` middleware if they require a logged-in user.
  * Verify `req.user.role` in backend routes for teacher/student specific actions.
* **Things AI should avoid modifying:**
  * Avoid changing Mongoose Schema core fields without ensuring backward compatibility or data migration.
  * Do not alter the JWT secret extraction method.

---
**Last Updated By:** Antigravity AI
**Last Updated On:** 2026-05-07
