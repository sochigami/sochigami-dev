/** Builds an internal link that works under any base path (repo subpath now, custom domain later). */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}
