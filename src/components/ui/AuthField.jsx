"use client";

export default function AuthField({ icon, label, id, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">{icon}</span>
        <input id={id} {...props} className="input !pl-10" aria-invalid={!!error} />
      </div>
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  );
}
