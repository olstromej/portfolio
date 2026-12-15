export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const publicPath = (path) => {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
};
