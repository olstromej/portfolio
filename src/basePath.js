export const basePath = "/portfolio";

export const publicPath = (path) => {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
};
