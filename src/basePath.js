export const publicPath = (path) =>
  path.startsWith("/") ? path : `/${path}`;
