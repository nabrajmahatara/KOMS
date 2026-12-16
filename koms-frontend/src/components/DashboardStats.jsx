import { useEffect, useState } from "react";
import { getTodayReport } from "../api/report.api";

function DashboardStats() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await getTodayReport();
        setReport(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load today's report.");
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, []);

  if (loading) return <p>Loading today&apos;s stats...</p>;
  if (error) return <p className="error" role="alert">{error}</p>;
  if (!report) return null;

  const activeOrders =
    (report.ordersByStatus.pending || 0) +
    (report.ordersByStatus.confirmed || 0) +
    (report.ordersByStatus.preparing || 0) +
    (report.ordersByStatus.ready || 0);

  return (
    <section className="panel">
      <h2>Today&apos;s Summary</h2>
      <div className="report-summary">
        <div className="stat-card">
          <span>Total Orders</span>
          <strong>{report.totalOrders}</strong>
        </div>
        <div className="stat-card">
          <span>Revenue</span>
          <strong>NPR {Number(report.totalRevenue).toFixed(0)}</strong>
        </div>
        <div className="stat-card">
          <span>Active Orders</span>
          <strong>{activeOrders}</strong>
        </div>
        <div className="stat-card">
          <span>Paid</span>
          <strong>{report.ordersByStatus.paid || 0}</strong>
        </div>
      </div>
    </section>
  );
}

export default DashboardStats;
