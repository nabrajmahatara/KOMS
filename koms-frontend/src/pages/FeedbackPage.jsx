import { useCallback, useEffect, useState } from "react";
import { listFeedback, deleteFeedback } from "../api/feedback.api";

const RATING_LABELS = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

function StarRating({ value }) {
  return (
    <span className="star-rating" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < value ? "star filled" : "star"}>
          ★
        </span>
      ))}
    </span>
  );
}

function FeedbackPage() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [filterRating, setFilterRating] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState("desc");

  const loadFeedback = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const filters = {};
      if (filterRating) filters.rating = filterRating;
      const response = await listFeedback(filters);
      setFeedbackList(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load feedback.");
    } finally {
      setLoading(false);
    }
  }, [filterRating]);

  useEffect(() => {
    loadFeedback();
  }, [loadFeedback]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this feedback entry?")) return;
    setDeletingId(id);
    try {
      await deleteFeedback(id);
      setFeedbackList((prev) => prev.filter((f) => f._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete feedback.");
    } finally {
      setDeletingId("");
    }
  };

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sorted = [...feedbackList].sort((a, b) => {
    let cmp = 0;
    if (sortField === "rating") cmp = a.rating - b.rating;
    else if (sortField === "createdAt")
      cmp = new Date(a.createdAt) - new Date(b.createdAt);
    else if (sortField === "customerName")
      cmp = (a.customerName || "").localeCompare(b.customerName || "");
    return sortDirection === "asc" ? cmp : -cmp;
  });

  const averageRating =
    feedbackList.length > 0
      ? (
          feedbackList.reduce((sum, f) => sum + f.rating, 0) /
          feedbackList.length
        ).toFixed(1)
      : "0.0";

  return (
    <main className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Customer experience</p>
          <h1>Feedback</h1>
        </div>
        <button type="button" className="button secondary" onClick={loadFeedback}>
          Refresh
        </button>
      </header>

      <section className="stats-row" style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <div className="stat-card">
          <span className="stat-value">{feedbackList.length}</span>
          <span className="stat-label">Total responses</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{averageRating}</span>
          <span className="stat-label">Average rating</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">
            {feedbackList.filter((f) => f.rating >= 4).length}
          </span>
          <span className="stat-label">Positive (4-5★)</span>
        </div>
      </section>

      <section className="panel">
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
          <label htmlFor="filter-rating">Filter by rating:</label>
          <select
            id="filter-rating"
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
          >
            <option value="">All ratings</option>
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r}★ — {RATING_LABELS[r]}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="error" role="alert">{error}</p>}

        {loading ? (
          <p>Loading feedback...</p>
        ) : feedbackList.length === 0 ? (
          <p>No feedback entries yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleSort("customerName")}
                  >
                    Customer {sortField === "customerName" ? (sortDirection === "asc" ? "↑" : "↓") : ""}
                  </th>
                  <th
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleSort("rating")}
                  >
                    Rating {sortField === "rating" ? (sortDirection === "asc" ? "↑" : "↓") : ""}
                  </th>
                  <th>Comment</th>
                  <th
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleSort("createdAt")}
                  >
                    Date {sortField === "createdAt" ? (sortDirection === "asc" ? "↑" : "↓") : ""}
                  </th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((fb) => (
                  <tr key={fb._id}>
                    <td>{fb.customerName || "Anonymous"}</td>
                    <td>
                      <StarRating value={fb.rating} />
                      <span className="muted"> {RATING_LABELS[fb.rating]}</span>
                    </td>
                    <td>{fb.comment || "—"}</td>
                    <td>{new Date(fb.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        type="button"
                        className="button danger"
                        disabled={deletingId === fb._id}
                        onClick={() => handleDelete(fb._id)}
                      >
                        {deletingId === fb._id ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default FeedbackPage;
