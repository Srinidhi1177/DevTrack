# DevTrack | Issue Management System

A full-stack issue tracking application built to create, manage, monitor and resolve software development issues.

## Overview

DevTrack is a lightweight issue management platform that allows users to create issues, assign priorities, track progress and manage resolution status through a simple dashboard.

## Features

- Create and manage issues.
- View all recorded issues.
- Assign Low, Medium and High priorities.
- Track Open, In Progress and Resolved statuses.
- Search issues by title.
- Filter issues by status.
- Update issue status.
- Delete issues.
- Dashboard statistics that update based on issue data.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- GitHub Copilot CLI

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
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/issues` | Retrieve all issues |
| POST | `/api/issues` | Create an issue |
| PATCH | `/api/issues/:id` | Update issue status |
| DELETE | `/api/issues/:id` | Delete an issue |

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

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
```

Replace the placeholder with your MongoDB Atlas connection string.

### 3. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Application Screenshots

### Dashboard

![DevTrack Dashboard](screenshots/dashboard.png)

### Issue Creation

![Issue Creation](screenshots/created-issue.png)

### Issue Search

![Issue Search](screenshots/issue-search-option.png)

### Issue Filtering

![Issue Filter](screenshots/issue-filter.png)

### Issue Status Update

![Issue Status Change](screenshots/issue-status-change.png)

### Resolved Issue

![Resolved Status](screenshots/resolved-status.png)

## AI-Assisted Development

GitHub Copilot CLI was used to review the project structure and understand the backend implementation.

The review covered:
- Backend file organisation.
- Express server configuration.
- MongoDB connection through Mongoose.
- Issue schema and API route implementation.
- Potential validation and error-handling improvements.

AI-generated explanations and suggestions were reviewed to improve understanding of the implementation.

## Learning Outcomes

Through DevTrack, I practised:

- Building REST APIs using Express.
- Connecting a React frontend to a backend.
- Managing MongoDB data using Mongoose.
- Implementing CRUD operations.
- Managing React state using useState and useEffect.
- Implementing search and filtering functionality.
- Using Git and GitHub for version control.
- Using AI-assisted development tools to review and understand code.

## Author

Developed as a software development internship assessment project.