import { useEffect, useState } from 'react';

export default function EmployeeCount() {
  const [count, setCount] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadCount() {
      try {
        const response = await fetch('/api/persons/count', { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Could not load the employee count. Try refreshing the page.');
        }

        const { totalDocuments } = await response.json();
        if (!Number.isInteger(totalDocuments) || totalDocuments < 0) {
          throw new Error('The API returned an invalid employee count.');
        }
        setCount(totalDocuments);
      } catch (requestError) {
        if (!controller.signal.aborted) setError(requestError.message);
      }
    }

    loadCount();
    return () => controller.abort();
  }, []);

  return (
    <section className="panel" aria-labelledby="count-heading">
      <h2 id="count-heading">Employee Count</h2>
      {error ? <p className="error" role="alert">{error}</p> : (
        <div className="count" role="status">
          {count === null ? <p>Loading employee count…</p> : (
            <>
              <span>Total employees</span>
              <strong>{count}</strong>
            </>
          )}
        </div>
      )}
    </section>
  );
}
