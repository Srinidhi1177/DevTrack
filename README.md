# DevTrack | Issue Management System

A full-stack issue tracking application designed to create, manage, monitor and resolve software development issues.

<p align="center">
  <a href="https://devtrack-frontend-wg6t.onrender.com/">
    <strong>🚀 View Live Application</strong>
  </a>
</p>

## Overview

DevTrack is a lightweight issue management platform that provides a centralised workspace for tracking software development tasks. Users can create issues, assign priorities, monitor progress and manage resolution status through an interactive dashboard.

**Live Demo:** https://devtrack-frontend-wg6t.onrender.com/

## Features

- **Issue Creation:** Create issues with titles, descriptions and priority levels.
- **Issue Management:** View and delete existing issues.
- **Priority Management:** Categorise issues as Low, Medium or High.
- **Status Tracking:** Manage Open, In Progress and Resolved statuses.
- **Search:** Find issues by title.
- **Filtering:** Filter issues based on their current status.
- **Dashboard Analytics:** View total issues and status-wise counts.
- **Persistent Storage:** Store issue information in MongoDB Atlas.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API | REST API |
| Development Tools | VS Code, Git, GitHub, Code0 |
| Deployment | Render |

## Application Architecture

The application follows a client-server architecture.

1. React provides the user interface.
2. The frontend sends HTTP requests to the Express backend.
3. Express routes process requests and interact with MongoDB through Mongoose.
4. MongoDB stores issue information.
5. The backend returns responses to the frontend, which updates the dashboard.

## Project Structure

```text
DevTrack/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Issue.js
│   ├── routes/
│   │   └── issueRoutes.js
│   ├── server.js
│   └── package.json
│
├── screenshots/
├── documentation/
│   └── AI_DEVELOPMENT_LOG.md
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/issues` | Retrieve all issues |
| POST | `/api/issues` | Create a new issue |
| PATCH | `/api/issues/:id` | Update issue status |
| DELETE | `/api/issues/:id` | Delete an issue |

## Application Screenshots

### 1. Dashboard

![DevTrack Dashboard](screenshots/dashboard.png)

### 2. Issue Creation

![Created Issue](screenshots/created-issue.png)

### 3. Issue Search

![Issue Search](screenshots/issue-search-option.png)

### 4. Issue Filtering

![Issue Filter](screenshots/issue-filter.png)

### 5. Issue Status Change

![Issue Status Change](screenshots/issue-status-change.png)

### 6. Resolved Status

![Resolved Status](screenshots/resolved-status.png)

## Deployment

DevTrack is deployed using Render.

| Component | Deployment |
|---|---|
| React Frontend | Render Static Site |
| Express Backend | Render Web Service |
| Database | MongoDB Atlas |

**Live Application:** [Open DevTrack](https://devtrack-frontend-wg6t.onrender.com/)

The frontend communicates with the deployed Express API using an environment-configured API URL.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Srinidhi1177/DevTrack.git
cd DevTrack
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
CLIENT_URL=http://localhost:5173
```

### 3. Start the backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 4. Install and start the frontend

Open another terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api/issues
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite, usually `http://localhost:5173`.

## AI-Assisted Development

Code0 was used during development to support code understanding, implementation review and targeted improvements.

AI-assisted activities included:

- Backend architecture and API review.
- Targeted backend status-validation improvement.
- React frontend architecture and accessibility review.
- Review of frontend implementation and potential improvements.

AI-generated suggestions were reviewed against the implementation, with development decisions and verification handled during the project.

Detailed prompts, findings and visual evidence are available in [`documentation/AI_DEVELOPMENT_LOG.md`](documentation/AI_DEVELOPMENT_LOG.md).

## Learning Outcomes

Through DevTrack, I gained practical experience in:

- Developing REST APIs using Express.js.
- Integrating a React frontend with a Node.js backend.
- Designing MongoDB schemas using Mongoose.
- Implementing CRUD operations.
- Managing application state with React hooks.
- Building search and filtering functionality.
- Deploying a full-stack application.
- Using Git and GitHub for version control.
- Applying AI-assisted development tools while reviewing implementation decisions.

## Author

Developed as a software development internship assessment project.

GitHub: [Srinidhi1177](https://github.com/Srinidhi1177)