export function isEmpty(value) {
  return value == null || (typeof value === "string" && value.trim() === "");
}

export function trim(value) {
  return isEmpty(value) ? "" : String(value).trim();
}

export function truncate(value, maxLength) {
  if (isEmpty(value)) return "";

  const str = String(value);
  return str.length > maxLength ? `${str.substring(0, maxLength)}...` : str;
}

export function toUpperCase(value) {
  return isEmpty(value) ? "" : String(value).toUpperCase();
}

export function toLowerCase(value) {
  return isEmpty(value) ? "" : String(value).toLowerCase();
}
