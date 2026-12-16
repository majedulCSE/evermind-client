"use client";

export default function GlobalError({ reset }) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted">An unexpected error happened. Please try again.</p>
      <div className="mt-8 flex gap-3">
        <button onClick={() => reset()} className="btn btn-primary">Try again</button>
        <a href="/" className="btn btn-ghost">Go home</a>
      </div>
    </div>
  );
}
