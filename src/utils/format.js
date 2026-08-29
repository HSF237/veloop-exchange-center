export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDate(isoString) {
  const d = new Date(isoString);
  const datePart = d.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timePart = d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart} · ${timePart}`;
}
