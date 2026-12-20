
import { useState, useEffect } from "react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/issues";

// Safely read API responses
const readResponse = async (response) => {
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.message || `Request failed (${response.status})`
    );
  }

  return data;
};

// Ensure issue data is always an array
const validateIssues = (data) => {
  if (!Array.isArray(data)) {
    throw new Error(
      "Invalid response from server. Expected a list of issues."
    );
  }

  return data;
};

function App() {
  // Issue data
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and filter
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Form data
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  // Request states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updatingIds, setUpdatingIds] = useState([]);
  const [deletingIds, setDeletingIds] = useState([]);

  // Fetch issues from backend
  const fetchIssues = async () => {
    const response = await fetch(API_URL);
    const data = await readResponse(response);

    return validateIssues(data);
  };

  // Initial loading
  useEffect(() => {
    let ignore = false;

    const loadIssues = async () => {
      try {
        const data = await fetchIssues();

        if (!ignore) {
          setIssues(data);
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Could not load issues.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadIssues();

    return () => {
      ignore = true;
    };
  }, []);

  // Create an issue
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!title.trim()) {
      setError("Please enter an issue title.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          priority,
        }),
      });

      await readResponse(response);

      // Reload the actual saved issue list
      const updatedIssues = await fetchIssues();

      setIssues(updatedIssues);

      setTitle("");
      setDescription("");
      setPriority("Medium");

    } catch (err) {
      setError(err.message || "Failed to create issue.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update issue status
  const updateStatus = async (id, status) => {
    if (
      updatingIds.includes(id) ||
      deletingIds.includes(id)
    ) {
      return;
    }

    try {
      setUpdatingIds((previous) => [...previous, id]);
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      await readResponse(response);

      // Update only the changed issue locally
      setIssues((previousIssues) =>
        previousIssues.map((issue) =>
          issue._id === id
            ? { ...issue, status }
            : issue
        )
      );

    } catch (err) {
      setError(err.message || "Failed to update issue status.");
    } finally {
      setUpdatingIds((previous) =>
        previous.filter((item) => item !== id)
      );
    }
  };

  // Delete an issue
  const deleteIssue = async (id) => {
    if (
      deletingIds.includes(id) ||
      updatingIds.includes(id)
    ) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this issue?"
    );

    if (!confirmed) return;

    try {
      setDeletingIds((previous) => [...previous, id]);
      setError("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      await readResponse(response);

      // Remove deleted issue locally
      setIssues((previousIssues) =>
        previousIssues.filter(
          (issue) => issue._id !== id
        )
      );

    } catch (err) {
      setError(err.message || "Failed to delete issue.");
    } finally {
      setDeletingIds((previous) =>
        previous.filter((item) => item !== id)
      );
    }
  };

  // Defensive array check
  const safeIssues = Array.isArray(issues) ? issues : [];

  // Search and filter
  const filteredIssues = safeIssues.filter((issue) => {
    const matchesSearch = (issue.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" ||
      issue.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const total = safeIssues.length;

  const open = safeIssues.filter(
    (issue) => issue.status === "Open"
  ).length;

  const progress = safeIssues.filter(
    (issue) => issue.status === "In Progress"
  ).length;

  const resolved = safeIssues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">
          DevTrack<span>.</span>
        </h2>

        <p className="nav-heading">WORKSPACE</p>

        <div className="nav-item active">
          ▦ Dashboard
        </div>

        <div className="nav-item">
          ◷ All Issues
        </div>

        <div className="sidebar-bottom">
          <p>PROJECT</p>
          <strong>DevTrack Workspace</strong>
          <small>Issue Management</small>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <p className="breadcrumb">
              Workspace / Dashboard
            </p>

            <h1>Good work starts here.</h1>

            <p className="subtitle">
              Keep track of your tasks and move things forward.
            </p>
          </div>

          <div className="date-label">
            DEVTRACK · ISSUE MANAGER
          </div>
        </header>

        {/* Dashboard statistics */}
        <section className="stats">

          <div className="stat-card">
            <span>Total Issues</span>
            <h2>{total}</h2>
            <small>All recorded issues</small>
          </div>

          <div className="stat-card">
            <span>Open</span>
            <h2>{open}</h2>
            <small>Waiting to be started</small>
          </div>

          <div className="stat-card">
            <span>In Progress</span>
            <h2>{progress}</h2>
            <small>Currently being worked on</small>
          </div>

          <div className="stat-card">
            <span>Resolved</span>
            <h2>{resolved}</h2>
            <small>Completed issues</small>
          </div>

        </section>

        {/* Main dashboard */}
        <section className="content-grid">

          {/* Create issue */}
          <div className="form-card">

            <div className="section-heading">
              <div>
                <h2>Create an issue</h2>
                <p>Add a task to your workspace.</p>
              </div>

              <span className="plus-icon">+</span>
            </div>

            <form onSubmit={handleSubmit}>

              <label htmlFor="issue-title">
                Issue title
              </label>

              <input
                id="issue-title"
                type="text"
                placeholder="e.g. Fix login page"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={120}
              />

              <label htmlFor="issue-description">
                Description
              </label>

              <textarea
                id="issue-description"
                placeholder="Describe the issue..."
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                rows="4"
                maxLength={1000}
              />

              <label htmlFor="issue-priority">
                Priority
              </label>

              <select
                id="issue-priority"
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value)
                }
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <button
                type="submit"
                className="create-btn"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Creating..."
                  : "+ Create Issue"}
              </button>

            </form>
          </div>

          {/* Recent issues */}
          <div className="issues-card">

            <div className="section-heading">
              <div>
                <h2>Recent Issues</h2>
                <p>Your latest workspace activity.</p>
              </div>

              <span className="issue-count">
                {total} issues
              </span>
            </div>

            {/* Search and filter */}
            <div className="filter-controls">

              <div className="filter-field">
                <label htmlFor="issue-search">
                  Search issues
                </label>

                <input
                  id="issue-search"
                  type="search"
                  placeholder="Search by issue title..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />
              </div>

              <div className="filter-field">
                <label htmlFor="status-filter">
                  Filter by status
                </label>

                <select
                  id="status-filter"
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(e.target.value)
                  }
                >
                  <option value="All">All statuses</option>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

            </div>

            {/* Loading */}
            {loading && (
              <p role="status" aria-live="polite">
                Loading issues...
              </p>
            )}

            {/* Error */}
            {error && (
              <p
                className="error-message"
                role="alert"
              >
                {error}
              </p>
            )}

            {/* Empty state */}
            {!loading && !error &&
              filteredIssues.length === 0 && (
                <div className="empty-state">

                  <div>✦</div>

                  {safeIssues.length === 0 ? (
                    <>
                      <h3>No issues yet</h3>
                      <p>
                        Create your first issue to get started.
                      </p>
                    </>
                  ) : (
                    <>
                      <h3>No matching issues</h3>
                      <p>
                        Try another search term or status filter.
                      </p>
                    </>
                  )}

                </div>
              )}

            {/* Issue list */}
            {!loading && (
              <div className="issue-list">

                {filteredIssues.map((issue) => (

                  <div
                    className="issue-item"
                    key={issue._id}
                  >

                    <div className="issue-info">

                      <h3>{issue.title}</h3>

                      <p>
                        {issue.description ||
                          "No description provided"}
                      </p>

                      <div className="issue-meta">

                        <span
                          className={`priority ${
                            (issue.priority || "Medium").toLowerCase()
                          }`}
                        >
                          {issue.priority || "Medium"} priority
                        </span>

                        <span className="issue-date">
                          {issue.createdAt
                            ? new Date(
                                issue.createdAt
                              ).toLocaleDateString()
                            : "Date unavailable"}
                        </span>

                      </div>
                    </div>

                    {/* Issue actions */}
                    <div className="issue-actions">

                      <label
                        className="visually-hidden"
                        htmlFor={`status-${issue._id}`}
                      >
                        Status for {issue.title}
                      </label>

                      <select
                        id={`status-${issue._id}`}
                        value={issue.status}
                        disabled={
                          updatingIds.includes(issue._id) ||
                          deletingIds.includes(issue._id)
                        }
                        onChange={(e) =>
                          updateStatus(
                            issue._id,
                            e.target.value
                          )
                        }
                      >
                        <option value="Open">Open</option>

                        <option value="In Progress">
                          In Progress
                        </option>

                        <option value="Resolved">
                          Resolved
                        </option>
                      </select>

                      {updatingIds.includes(issue._id) && (
                        <small role="status">
                          Updating...
                        </small>
                      )}

                      <button
                        type="button"
                        className="delete-btn"
                        disabled={
                          deletingIds.includes(issue._id) ||
                          updatingIds.includes(issue._id)
                        }
                        onClick={() =>
                          deleteIssue(issue._id)
                        }
                        aria-label={`Delete issue: ${issue.title}`}
                      >
                        {deletingIds.includes(issue._id)
                          ? "Deleting..."
                          : "Delete"}
                      </button>

                    </div>

                  </div>

                ))}

              </div>
            )}

          </div>
        </section>

        <footer>
          DevTrack · Keep your work moving forward.
        </footer>

      </main>
    </div>
  );
}

export default App;
