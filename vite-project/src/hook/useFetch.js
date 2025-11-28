import { useState, useEffect, useCallback } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);

    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Error en la petición");
        return res.json();
      })
      .then((data) => setData(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url]);

  useEffect(() => {
    const abort = fetchData();
    return abort; // cleanup
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
