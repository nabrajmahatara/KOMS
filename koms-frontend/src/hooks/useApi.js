import { useCallback, useEffect, useState } from "react";

function useApi(apiFn, { immediate = true, initialData = null } = {}) {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState("");

  const execute = useCallback(
    async (...args) => {
      setLoading(true);
      setError("");
      try {
        const response = await apiFn(...args);
        setData(response.data);
        return response;
      } catch (err) {
        const message =
          err.response?.data?.message || "An unexpected error occurred.";
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [apiFn]
  );

  useEffect(() => {
    if (immediate) {
      execute().catch(() => {});
    }
  }, [execute, immediate]);

  return { data, loading, error, execute, setData };
}

export default useApi;
