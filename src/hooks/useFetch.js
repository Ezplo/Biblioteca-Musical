import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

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

    axios.get(url, { signal: controller.signal })
      .then((response) => setData(response.data))
      .catch((err) => {
        if (!axios.isCancel(err) && err.code !== 'ERR_CANCELED' && err.name !== 'AbortError') {
          setError(err.response?.data?.message || err.message || 'Ocurrió un error al consultar la API.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [url, attempt]);

  return { data, loading, error, refetch };
}

export default useFetch;
