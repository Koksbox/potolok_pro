const base = import.meta.env.BASE_URL;

export function assetUrl(path) {
  return `${base}${String(path).replace(/^\//, '')}`;
}

export function pageUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return base;
  return `${base.replace(/\/$/, '')}${normalized}`;
}

export function currentPage() {
  const basePath = base.replace(/\/$/, '');
  let path = window.location.pathname;
  if (basePath && path.startsWith(basePath)) {
    path = path.slice(basePath.length) || '/';
  }
  return path.replace(/\/$/, '') || '/';
}
