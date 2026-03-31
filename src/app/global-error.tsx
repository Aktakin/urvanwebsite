'use client';

export default function GlobalError(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { reset } = props ?? {};
  return (
    <html lang="en">
      <head>
        <title>Error - UrvanCyber</title>
      </head>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          backgroundColor: '#0f172a',
          color: '#fff',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <h1 style={{ fontSize: 20, marginBottom: 8 }}>Something went wrong</h1>
        <p style={{ color: '#94a3b8', fontSize: 14, marginBottom: 24, textAlign: 'center', maxWidth: 400 }}>
          A critical error occurred. Try refreshing the page.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: '10px 20px',
            borderRadius: 8,
            backgroundColor: '#06b6d4',
            color: '#fff',
            border: 'none',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
        <a
          href="/"
          style={{
            marginTop: 16,
            color: '#94a3b8',
            fontSize: 14,
          }}
        >
          Go home
        </a>
      </body>
    </html>
  );
}
