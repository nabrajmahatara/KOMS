import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomerOrderExperience from "../components/CustomerOrderExperience";
import { getOccupiedPublicTables, submitPublicTableOrder } from "../api/public.api";

function CustomerTableOrderPage() {
  const { tableId } = useParams();
  const [table, setTable] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true); setLoadFailed(false);
      try {
        const response = await getOccupiedPublicTables();
        const matched = response.data.find((entry) => entry._id === tableId);
        if (!cancelled) setTable(matched || null);
      } catch {
        // A failed request is not the same as a closed table: show a retry instead of "isn't open".
        if (!cancelled) setLoadFailed(true);
      } finally { if (!cancelled) setLoading(false); }
    };
    void load();
    return () => { cancelled = true; };
  }, [tableId, attempt]);

  if (loading) return <main className="customer-page"><p>Loading your table...</p></main>;
  if (loadFailed) return <main className="customer-page customer-message"><h1>We couldn&apos;t load your table</h1><p className="error" role="alert">Something went wrong while connecting to the restaurant. Please check your connection and try again.</p><button type="button" className="button" onClick={() => setAttempt((count) => count + 1)}>Try again</button></main>;
  if (!table) return <main className="customer-page customer-message"><h1>This table isn&apos;t open for ordering</h1><p>Please ask a staff member to seat you, then choose your table again.</p></main>;
  return <CustomerOrderExperience tableName={table.name} sessionKey={`table:${tableId}`} showWelcome={false} submitOrder={(body) => submitPublicTableOrder(tableId, body)} />;
}

export default CustomerTableOrderPage;
