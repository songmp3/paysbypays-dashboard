export default function StatusBadge({ status }) {
  const colors = {
    SUCCESS: "#3ac569",
    FAILED: "#f54748",
    CANCELLED: "#ffa133",
    PENDING: "#4da6ff",
  };

  return (
    <span
      className={`payments-status payments-status--${status.toLowerCase()}`}
      style={{
        background: `${colors[status]}22`,
        color: colors[status],
      }}
    >
      {status}
    </span>
  );
}