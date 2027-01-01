import { Link } from "react-router-dom";

function Breadcrumb({ items = [] }) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="breadcrumb-nav" style={{ padding: "0.5rem 0", fontSize: "0.875rem" }}>
      <ol style={{ display: "flex", listStyle: "none", margin: 0, padding: 0, gap: "0.25rem", alignItems: "center", flexWrap: "wrap" }}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              {index > 0 && (
                <span aria-hidden="true" style={{ color: "#9ca3af" }}>/</span>
              )}
              {isLast || !item.to ? (
                <span aria-current={isLast ? "page" : undefined} style={{ color: isLast ? "#111827" : "#6b7280", fontWeight: isLast ? 600 : 400 }}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} style={{ color: "#2563eb", textDecoration: "none" }}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
