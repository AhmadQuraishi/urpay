import AppContext from 'urpay/utils/AppContext';

export const fetchOrCache = async <T>(
  apiCall: () => Promise<T>,
  cacheKey?: string
): Promise<T> => {
  let response: T | null = null;
  try {
    response = await apiCall();

    if (cacheKey) {
      if ((response as any)?.withError === false) {
        AppContext.put(cacheKey, response, true);
      } else {
        AppContext.delete(cacheKey, true);
      }
    }
  } catch (error) {
    if ((response as any)?.withError === true) {
      throw error;
    } else {
      if (cacheKey) {
        response = AppContext.get(cacheKey, true);
      }

      if (!response) {
        throw error;
      }
    }
  }

  return response;
};
