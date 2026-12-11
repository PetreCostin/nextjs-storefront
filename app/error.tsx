'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="empty">
      <h1>Something went wrong</h1>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
