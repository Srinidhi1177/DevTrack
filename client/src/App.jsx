
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/issues";

function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  // Fetch issues from backend
  
  const fetchIssues = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not fetch issues");
      }

      const data = await response.json();

      setError("");
      setIssues(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  
  useEffect(() => {
    let ignore = false;

    const loadIssues = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Could not fetch issues");
        }

        const data = await response.json();

        if (!ignore) {
          setIssues(data);
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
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


  // Create a new issue
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter an issue title");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          priority,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Could not create issue");
      }

      setTitle("");
      setDescription("");
      setPriority("Medium");

      await fetchIssues();
    } catch (err) {
      setError(err.message);
    }
  };

  // Update issue status
  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error("Could not update status");
      }

      await fetchIssues();
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete issue
  const deleteIssue = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this issue?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Could not delete issue");
      }

      await fetchIssues();
    } catch (err) {
      setError(err.message);
    }
  };
  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || issue.status === filterStatus;

    return matchesSearch && matchesStatus;
  });
  const total = issues.length;
  const open = issues.filter((i) => i.status === "Open").length;
  const progress = issues.filter(
    (i) => i.status === "In Progress"
  ).length;
  const resolved = issues.filter(
    (i) => i.status === "Resolved"
  ).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">DevTrack<span>.</span></h2>

        <p className="nav-heading">WORKSPACE</p>

        <div className="nav-item active">▦ Dashboard</div>
        <div className="nav-item">◷ All Issues</div>

        <div className="sidebar-bottom">
          <p>PROJECT</p>
          <strong>DevTrack Workspace</strong>
          <small>Issue Management</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h1>Good work starts here.</h1>
            <p className="subtitle">
              Keep track of your tasks and move things forward.
            </p>
          </div>

          <div className="date-label">
            DEVTRACK · ISSUE MANAGER
          </div>
        </header>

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

        <section className="content-grid">
          <div className="form-card">
            <div className="section-heading">
              <div>
                <h2>Create an issue</h2>
                <p>Add a task to your workspace.</p>
              </div>
              <span className="plus-icon">+</span>
            </div>
            

            <form onSubmit={handleSubmit}>
              <label>Issue title</label>
              <input
                type="text"
                placeholder="e.g. Fix login page"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>Description</label>
              <textarea
                placeholder="Describe the issue..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
              />

              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <button type="submit" className="create-btn">
                + Create Issue
              </button>
            </form>
          </div>

          <div className="issues-card">
            <div className="section-heading">
              <div>
                <h2>Recent Issues</h2>
                <p>Your latest workspace activity.</p>
              </div>
              <span className="issue-count">{total} issues</span>
            </div>
            <div className="filter-controls">
              <input
                type="text"
                placeholder="Search issues..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            {loading && <p>Loading issues...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && filteredIssues.length === 0 && (
              <div className="empty-state">
                <div>✦</div>
                <h3>No issues yet</h3>
                <p>Create your first issue to get started.</p>
              </div>
            )}

            <div className="issue-list">
              {filteredIssues.map((issue) => (
                <div className="issue-item" key={issue._id}>
                  <div className="issue-info">
                    <h3>{issue.title}</h3>
                    <p>{issue.description || "No description provided"}</p>

                    <div className="issue-meta">
                      <span className={`priority ${issue.priority.toLowerCase()}`}>
                        {issue.priority} priority
                      </span>

                      <span className="issue-date">
                        {new Date(issue.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="issue-actions">
                    <select
                      value={issue.status}
                      onChange={(e) =>
                        updateStatus(issue._id, e.target.value)
                      }
                    >
                      <option>Open</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>

                    <button
                      className="delete-btn"
                      onClick={() => deleteIssue(issue._id)}
                      title="Delete issue"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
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
