import { useState, useEffect } from "react";

function SearchInput({ value, onChange, placeholder = "Search...", delay = 300 }) {
  const [local, setLocal] = useState(value || "");

  useEffect(() => {
    setLocal(value || "");
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (local !== value) onChange(local);
    }, delay);
    return () => clearTimeout(timer);
  }, [local, delay, onChange, value]);

  const handleClear = () => {
    setLocal("");
    onChange("");
  };

  return (
    <div className="search-input-wrapper" style={{ position: "relative", display: "inline-block" }}>
      <input
        type="search"
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="search-input"
      />
      {local && (
        <button
          type="button"
          className="search-clear"
          onClick={handleClear}
          aria-label="Clear search"
          style={{
            position: "absolute",
            right: "0.5rem",
            top: "50%",
            transform: "translateY(-50%)",
            border: "none",
            background: "none",
            cursor: "pointer",
            fontSize: "1.1rem",
            color: "#888",
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchInput;
