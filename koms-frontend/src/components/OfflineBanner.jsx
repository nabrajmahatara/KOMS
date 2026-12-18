import useOnlineStatus from "../hooks/useOnlineStatus";

function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="alert"
      className="offline-banner"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "0.75rem",
        backgroundColor: "#dc3545",
        color: "#fff",
        textAlign: "center",
        fontWeight: 600,
        zIndex: 9999,
      }}
    >
      You are offline. Some features may not work until your connection is restored.
    </div>
  );
}

export default OfflineBanner;
