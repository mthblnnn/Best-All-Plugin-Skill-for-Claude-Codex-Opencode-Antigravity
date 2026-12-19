/** The exact slash-delimited parent spelling in an inventory. */
export const parentPath = (path) => path.slice(0, Math.max(0, path.lastIndexOf("/")));
