function basePath() {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!raw || raw === "/") return "";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

/** Public-file URL, prefixed when the site is served under a GitHub Pages subpath. */
export function publicPath(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath()}${normalized}`;
}
