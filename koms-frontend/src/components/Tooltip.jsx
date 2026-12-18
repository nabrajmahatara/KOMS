import { useState } from "react";

function Tooltip({ text, children, position = "top" }) {
  const [visible, setVisible] = useState(false);

  const positionStyles = {
    top: { bottom: "100%", left: "50%", transform: "translateX(-50%)", marginBottom: "0.5rem" },
    bottom: { top: "100%", left: "50%", transform: "translateX(-50%)", marginTop: "0.5rem" },
    left: { right: "100%", top: "50%", transform: "translateY(-50%)", marginRight: "0.5rem" },
    right: { left: "100%", top: "50%", transform: "translateY(-50%)", marginLeft: "0.5rem" },
  };

  return (
    <span
      className="tooltip-wrapper"
      style={{ position: "relative", display: "inline-block" }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          className="tooltip-bubble"
          role="tooltip"
          style={{
            position: "absolute",
            ...positionStyles[position],
            padding: "0.4rem 0.75rem",
            backgroundColor: "#1a1a2e",
            color: "#fff",
            fontSize: "0.8rem",
            borderRadius: "4px",
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 1000,
          }}
        >
          {text}
        </span>
      )}
    </span>
  );
}

export default Tooltip;
