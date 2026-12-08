import { useCallback, useEffect, useState } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  const refetch = useCallback(() => setAttempt((current) => current + 1), []);

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError('');
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('No fue posible obtener la información.');
        return response.json();
      })
      .then((result) => setData(result))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message || 'Ocurrió un error al consultar la API.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [url, attempt]);

  return { data, loading, error, refetch };
}

export default useFetch;
