"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          padding: "1.25rem",
          textAlign: "center",
          backgroundColor: "#120404",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "1.875rem" }}>
          Something went wrong
        </h1>
        <p style={{ margin: 0, maxWidth: "28rem", color: "rgba(255,255,255,0.7)" }}>
          An unexpected error occurred while loading this page. Please try
          again.
        </p>
        {error?.digest ? (
          <p style={{ margin: 0, fontSize: "0.75rem", color: "rgba(255,255,255,0.5)" }}>
            Error reference: {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => reset()}
          style={{
            cursor: "pointer",
            borderRadius: "9999px",
            border: "1px solid rgba(255,169,77,0.28)",
            background: "linear-gradient(135deg, rgba(91,29,14,0.36), rgba(31,10,7,0.42))",
            color: "#FFE2C2",
            boxShadow: "inset 0 1px 0 rgba(255,226,194,0.12), 0 18px 48px rgba(8,3,3,0.28)",
            backdropFilter: "blur(18px) saturate(145%)",
            WebkitBackdropFilter: "blur(18px) saturate(145%)",
            padding: "0.75rem 1.5rem",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
