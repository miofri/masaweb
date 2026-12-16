/**
 * Shared presentation of loading, failure and empty results.
 * This component does not fetch data; the page owns that responsibility.
 */
export default function DataState({ status, isEmpty, onRetry, children }) {
  if (status === 'loading') {
    return (
      <p className="data-state" role="status">
        Loading…
      </p>
    );
  }

  if (status === 'error') {
    return (
      <div className="data-state" role="alert">
        <p>We couldn't load this content.</p>
        <button type="button" className="button button-secondary" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  if (isEmpty) {
    return <p className="data-state">No entries yet.</p>;
  }

  return children;
}
