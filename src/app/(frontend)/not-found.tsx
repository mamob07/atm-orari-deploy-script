import Link from "next/link"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-8 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Errore 404</p>
      <h1 className="mt-3 text-3xl font-extrabold tracking-wide">Pagina non trovata</h1>
      <p className="mt-4 text-muted">La fermata o la linea che cerchi non esiste o non è più attiva.</p>
      <Link
        className="mt-8 inline-flex h-12 items-center rounded-2xl bg-accent px-6 text-lg font-bold text-ink transition hover:bg-accent-soft"
        href="/"
      >
        Torna ai preferiti
      </Link>
    </main>
  )
}
