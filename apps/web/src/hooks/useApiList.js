import { useEffect, useState } from 'react';

/**
 * Loads a public list for the current page.
 * Supply a stable, imported fetch function (not an inline arrow function).
 * Abort pending requests when leaving the page or retrying, including when
 * React StrictMode performs its development-only mount/unmount checks.
 */
export default function useApiList(fetchList) {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setStatus('loading');

      try {
        const items = await fetchList(controller.signal);

        if (!controller.signal.aborted) {
          setData(items);
          setStatus('ready');
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus('error');
        }
      }
    }

    load();

    return () => controller.abort();
  }, [fetchList, attempt]);

  function retry() {
    setStatus('loading');
    setAttempt((previousAttempt) => previousAttempt + 1);
  }

  return { data, status, retry };
}
