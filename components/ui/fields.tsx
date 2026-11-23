import { useId, type ComponentProps, type ReactNode } from "react";

type FieldProps = { label: ReactNode; hint?: ReactNode; error?: string };

const fieldClass =
  "min-h-11 w-full rounded-control border border-control-border bg-background px-3 py-2 text-foreground aria-invalid:border-2 disabled:cursor-not-allowed disabled:opacity-60";

function useField(
  id: string | undefined,
  description: string | undefined,
  hint: ReactNode,
  error: string | undefined,
) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hintId = hint != null ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  return {
    id: controlId,
    hintId,
    errorId,
    describedBy:
      [description, hintId, errorId].filter(Boolean).join(" ") || undefined,
  };
}

function FieldMessages({
  hint,
  error,
  hintId,
  errorId,
}: Omit<FieldProps, "label"> & { hintId?: string; errorId?: string }) {
  return (
    <>
      {hintId && (
        <p id={hintId} className="text-small text-muted">
          {hint}
        </p>
      )}
      {errorId && (
        <p id={errorId} className="text-small text-danger">
          <strong>Error:</strong> {error}
        </p>
      )}
    </>
  );
}

export function Input({
  label,
  hint,
  error,
  id,
  className = "",
  "aria-describedby": description,
  "aria-invalid": invalid,
  ...props
}: ComponentProps<"input"> & FieldProps) {
  const field = useField(id, description, hint, error);
  return (
    <div className="grid gap-1">
      <label htmlFor={field.id}>{label}</label>
      <input
        {...props}
        id={field.id}
        className={`${fieldClass} ${className}`}
        aria-describedby={field.describedBy}
        aria-invalid={error ? true : invalid}
      />
      <FieldMessages
        hint={hint}
        error={error}
        hintId={field.hintId}
        errorId={field.errorId}
      />
    </div>
  );
}

export function Select({
  label,
  hint,
  error,
  id,
  className = "",
  "aria-describedby": description,
  "aria-invalid": invalid,
  ...props
}: ComponentProps<"select"> & FieldProps) {
  const field = useField(id, description, hint, error);
  return (
    <div className="grid gap-1">
      <label htmlFor={field.id}>{label}</label>
      <select
        {...props}
        id={field.id}
        className={`${fieldClass} ${className}`}
        aria-describedby={field.describedBy}
        aria-invalid={error ? true : invalid}
      />
      <FieldMessages
        hint={hint}
        error={error}
        hintId={field.hintId}
        errorId={field.errorId}
      />
    </div>
  );
}

export function Checkbox({
  label,
  hint,
  error,
  id,
  className = "",
  "aria-describedby": description,
  "aria-invalid": invalid,
  ...props
}: Omit<ComponentProps<"input">, "type"> & FieldProps) {
  const field = useField(id, description, hint, error);
  return (
    <div className="grid gap-1">
      <label
        htmlFor={field.id}
        className="inline-flex min-h-11 w-fit items-center gap-3"
      >
        <input
          {...props}
          type="checkbox"
          id={field.id}
          className={`size-5 shrink-0 accent-primary disabled:opacity-60 ${className}`}
          aria-describedby={field.describedBy}
          aria-invalid={error ? true : invalid}
        />
        <span>{label}</span>
      </label>
      <FieldMessages
        hint={hint}
        error={error}
        hintId={field.hintId}
        errorId={field.errorId}
      />
    </div>
  );
}
