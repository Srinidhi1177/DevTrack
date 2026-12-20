# DevTrack | AI-Assisted Development Log

This document records the use of Code0 during the development of DevTrack, including the prompts used, AI-generated findings, independent review and development outcomes.

## Activity 1: Backend Architecture Review

**Tool:** Code0  
**File scope:** Backend project files  
**Purpose:** Understand the existing backend architecture and identify potential improvements.

### Prompt

Asked Code0 to inspect the backend implementation and explain:

- The purpose of each backend file.
- Express server configuration.
- MongoDB connection using Mongoose.
- Issue schema structure.
- GET, POST, PATCH and DELETE API operations.
- Potential validation, security and error-handling improvements.

### AI-generated findings

The review explained the responsibilities of:

- `server.js` for Express configuration and server startup.
- `config/db.js` for MongoDB connectivity.
- `models/Issue.js` for issue schema definition.
- `routes/issueRoutes.js` for API implementation.

It also identified improvements involving PATCH validation, API error handling, pagination, configuration validation and testing.

### Independent review

Reviewed the findings against the existing backend implementation and used the explanations to understand the request and database flow.

### Outcome

Developed a clearer understanding of the backend architecture and identified areas for improvement.

### Evidence

![Code0 Backend Architecture Review](../screenshots/code0-backend-review.png)

---

## Activity 2: Backend Status Validation Improvement

**Tool:** Code0  
**File scope:** `server/routes/issueRoutes.js`  
**Purpose:** Improve validation for issue status updates.

### Prompt

Asked Code0 to make a targeted improvement to the PATCH endpoint:

1. Require a status field.
2. Accept only Open, In Progress or Resolved.
3. Return HTTP 400 for missing or invalid status.
4. Preserve existing functionality for valid updates.
5. Avoid modifying unrelated files.

### AI-assisted approach

Code0 inspected the existing route and prepared a targeted change to validate the status before passing the update to Mongoose.

The proposed validation checks the request body and returns a clear client error when the status is missing or invalid.

### Independent review and verification

The proposed change was reviewed in the route file. The expected verification cases were:

- Missing status should return HTTP 400.
- Invalid status should return HTTP 400.
- Valid status should update the issue successfully.

### Outcome

Focused on improving API input validation without changing unrelated backend functionality.

### Evidence

![Code0 Backend Status Validation](../screenshots/code0-patch-validation.png)

---

## Activity 3: Frontend Architecture and Code Review

**Tool:** Code0  
**Files reviewed:** `client/src/App.jsx`, `client/src/App.css`  
**Purpose:** Understand the React frontend and identify potential implementation and accessibility improvements.

### Prompt

Asked Code0 to explain:

1. React component structure.
2. `useState` and `useEffect` usage.
3. API integration for CRUD operations.
4. Search and filtering implementation.
5. Potential bugs and accessibility improvements.

Code0 was instructed not to modify any files.

### AI-generated findings

The review explained:

- How `useState` manages issues, loading states, errors and form values.
- How `useEffect` fetches issue data from the backend.
- How GET, POST, PATCH and DELETE requests communicate with the Express API.
- How dashboard statistics are calculated.
- How search and status filtering work.

It also identified potential improvements:

- Adding explicit labels to form controls.
- Improving keyboard focus visibility.
- Distinguishing API errors from empty search results.
- Adding loading and pending states for mutations.
- Making the API URL configurable for deployment.
- Handling failed refresh requests after successful updates.

### Independent review

Compared the findings with the existing React implementation. The review was performed without modifying the frontend files.

### Outcome

Improved understanding of React state management, frontend-backend communication, accessibility and potential improvements to the application.

### Evidence

![Code0 Frontend Architecture Review](../screenshots/code0-frontend-review.png)

---

## Activity 4: Frontend Reliability and Error Handling Improvements

**Tool:** Code0 and ChatGPT  
**File scope:** `client/src/App.jsx`  
**Purpose:** Improve frontend request handling, state updates and error handling.

### Development focus

Worked on improving:

- API response validation.
- Prevention of duplicate issue submissions.
- Loading indicators during issue creation, status updates and deletion.
- Frontend state updates after successful API operations.
- Error messages for failed API requests.
- Empty-state handling when there are no issues or no matching search results.

### Independent review and verification

Reviewed the updated React implementation and tested the application using the deployed backend.

The deployment testing also helped identify and investigate an unexpected API response-format issue in the frontend.

### Outcome

Improved the reliability of frontend data handling and gained practical experience in debugging a deployed React application.

### Evidence

![Code0 Frontend Review](../screenshots/code0-frontend-review.png)

---

## Summary

The development activities covered backend understanding, targeted API validation, frontend architecture review and frontend reliability improvements.

Code0 was used as a development assistant rather than as a replacement for understanding the implementation. Its findings and suggestions were reviewed against the project code, and the application was tested during development and deployment.

**Project:** DevTrack  
**Repository:** https://github.com/Srinidhi1177/DevTrack  
**Live Application:** https://devtrack-frontend-wg6t.onrender.com/