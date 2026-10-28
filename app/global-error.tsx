"use client"

import { useEffect } from "react"

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          background: "#f6f3ee",
          color: "#1c2e2a",
          fontFamily: "Georgia, serif",
        }}
      >
        <main style={{ maxWidth: "36rem", padding: "4rem 1.5rem" }}>
          <p style={{ letterSpacing: "0.16em", textTransform: "uppercase", fontSize: "0.75rem" }}>
            AGS
          </p>
          <h1 style={{ fontSize: "2.4rem", lineHeight: 1.1 }}>Le site est indisponible.</h1>
          <p style={{ lineHeight: 1.6 }}>
            Rechargez la page. Si l'erreur continue, relisez le dernier changement avant de le
            partager.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: "1.5rem",
              border: 0,
              borderRadius: "0.5rem",
              background: "#1d433b",
              color: "#f6f3ee",
              padding: "0.7rem 1rem",
            }}
          >
            Réessayer
          </button>
        </main>
      </body>
    </html>
  )
}
