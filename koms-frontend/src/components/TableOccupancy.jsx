import { useEffect, useState } from "react";
import api from "../api/axios";

function TableOccupancy() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchOccupancy() {
      try {
        const response = await api.get("/reports/table-occupancy");
        if (!cancelled) setData(response.data.data);
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || "Unable to load table occupancy.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchOccupancy();
    const interval = setInterval(fetchOccupancy, 30000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  if (loading) return <div className="stat-card">Loading occupancy...</div>;
  if (error) return <div className="stat-card" style={{ color: "red" }}>{error}</div>;
  if (!data) return null;

  const { summary, occupancyRate, capacityUtilisation } = data;

  return (
    <div className="table-occupancy">
      <h3>Table Occupancy</h3>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <div className="stat-card">
          <span className="stat-value">{occupancyRate}%</span>
          <span className="stat-label">Occupancy rate</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{capacityUtilisation}%</span>
          <span className="stat-label">Capacity used</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: "var(--color-success, green)" }}>{summary.free}</span>
          <span className="stat-label">Free</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: "var(--color-warning, orange)" }}>{summary.occupied}</span>
          <span className="stat-label">Occupied</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: "var(--color-info, blue)" }}>{summary.reserved}</span>
          <span className="stat-label">Reserved</span>
        </div>
      </div>
    </div>
  );
}

export default TableOccupancy;
