export function formatDate(date) {
  return format(date, "yyyy-MM-dd");
}

export function formatDateTime(date) {
  return format(date, "yyyy-MM-dd HH:mm:ss");
}

export function isValidDate(date) {
  return date instanceof Date && !isNaN(date);
}

export function format(date, pattern) {
  if (!isValidDate(date)) return "";

  const yyyy = date.getFullYear();
  const MM = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const HH = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");

  return pattern
    .replace("yyyy", yyyy)
    .replace("MM", MM)
    .replace("dd", dd)
    .replace("HH", HH)
    .replace("mm", mm)
    .replace("ss", ss);
}
