// Prefix an internal path with the configured base ("/nonprofit-demo").
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/') {
  return base + (path.startsWith('/') ? path : '/' + path);
}
