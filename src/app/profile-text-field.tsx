'use client';

type Props = {
  id: string;
  label: string;
  value: string;
  maxLength: number;
  error?: string;
  autoComplete?: string;
  required?: boolean;
  className?: string;
  onChange: (value: string) => void;
};

export function ProfileTextField({
  id,
  label,
  value,
  maxLength,
  error,
  autoComplete,
  required = false,
  className = 'grid gap-2 text-sm font-medium',
  onChange,
}: Props) {
  const errorId = `${id}-error`;
  return (
    <label className={className} htmlFor={id}>
      {label} {required && <span className="text-destructive">*</span>}
      <input
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        autoComplete={autoComplete}
        className="border-border bg-background focus-visible:ring-ring min-h-12 rounded-lg border px-3 text-base transition outline-none focus-visible:ring-2"
        id={id}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        value={value}
      />
      {error && (
        <span className="text-destructive font-normal" id={errorId}>
          {error}
        </span>
      )}
    </label>
  );
}
