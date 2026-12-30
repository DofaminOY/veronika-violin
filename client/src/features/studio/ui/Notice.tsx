export function Notice({
  value,
  error = false,
}: {
  value: string;
  error?: boolean;
}) {
  return value ? (
    <p
      className={error ? "studio-notice error" : "studio-notice"}
      role="status"
    >
      {value}
    </p>
  ) : null;
}
