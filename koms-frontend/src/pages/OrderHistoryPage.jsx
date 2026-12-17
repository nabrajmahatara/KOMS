import { useEffect, useState } from "react";
import { listOrders } from "../api/order.api";

const STATUS_OPTIONS = [
  "all",
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "served",
  "paid",
  "cancelled",
];

function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const filters = {};
        if (statusFilter !== "all") filters.status = statusFilter;
        if (dateFilter) filters.date = dateFilter;
        const response = await listOrders(filters);
        setOrders(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load order history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [statusFilter, dateFilter]);

  const filteredOrders = orders.filter((order) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      order.table?.name?.toLowerCase().includes(term) ||
      order.waiter?.username?.toLowerCase().includes(term) ||
      order._id.toLowerCase().includes(term)
    );
  });

  const totalRevenue = filteredOrders
    .filter((o) => o.status === "paid")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <main className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Reports</p>
          <h1>Order History</h1>
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "14px",
          marginBottom: "24px",
        }}
      >
        <div>
          <label htmlFor="status-filter">Filter by status</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: "100%", marginTop: "4px" }}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status === "all" ? "All statuses" : status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date-filter">Filter by date</label>
          <input
            id="date-filter"
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            style={{ width: "100%", marginTop: "4px" }}
          />
        </div>

        <div>
          <label htmlFor="search">Search table or waiter</label>
          <input
            id="search"
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: "100%", marginTop: "4px" }}
          />
        </div>
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <div className="stat-card" style={{ padding: "16px", flex: "1" }}>
          <small>Total Orders</small>
          <strong>{filteredOrders.length}</strong>
        </div>
        <div className="stat-card" style={{ padding: "16px", flex: "1" }}>
          <small>Revenue (Paid)</small>
          <strong>NPR {totalRevenue.toFixed(2)}</strong>
        </div>
      </div>

      {loading ? (
        <p>Loading order history...</p>
      ) : filteredOrders.length === 0 ? (
        <section className="panel">
          <p>No orders found matching your filters.</p>
        </section>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={thStyle}>Table</th>
                <th style={thStyle}>Waiter</th>
                <th style={thStyle}>Items</th>
                <th style={thStyle}>Total</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order._id}>
                  <td style={tdStyle}>{order.table?.name || "—"}</td>
                  <td style={tdStyle}>{order.waiter?.username || "—"}</td>
                  <td style={tdStyle}>{order.items.length}</td>
                  <td style={tdStyle}>
                    NPR {Number(order.totalAmount).toFixed(2)}
                  </td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: "600",
                        background: statusColors[order.status] || "#eee",
                        color: "#fff",
                      }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    {new Date(order.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

const statusColors = {
  pending: "#e8a317",
  confirmed: "#3182ce",
  preparing: "#dd6b20",
  ready: "#38a169",
  served: "#2b6cb0",
  paid: "#276749",
  cancelled: "#c53030",
};

const thStyle = {
  textAlign: "left",
  padding: "10px 12px",
  borderBottom: "2px solid #dfbcb4",
  fontSize: "12px",
  color: "#80564e",
  fontWeight: "600",
};

const tdStyle = {
  padding: "10px 12px",
  borderBottom: "1px solid #dfbcb4",
  fontSize: "14px",
};

export default OrderHistoryPage;
