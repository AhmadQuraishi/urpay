export const parseQueryString = (queryString: string) => {
  const params: Record<string, string> = {};
  if (!queryString || typeof queryString !== 'string') {
    return params;
  }
  queryString
    .replace(/^\?/, '')
    .split('&')
    .forEach((pair) => {
      const [key, value] = pair.split('=');
      if (key) {
        params[key] = decodeURIComponent(value || '');
      }
    });
  return params;
};
