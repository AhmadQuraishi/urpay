import AppContext from 'urpay/utils/AppContext';

const stateChangeMiddleware = (store) => (next) => (action) => {
  // This function will be called whenever an action is dispatched
  const keysToWatch: Object = {
    UserAddress: true,
    UserDetails: true,
    UserLocation: true,
  };

  const prevState = store.getState();
  const result = next(action); // Call the next middleware/reducer in line

  // Check if state has changed
  const newState = store.getState();
  Object.keys(keysToWatch).map((key) => {
    if (prevState[key] !== newState[key]) {
      AppContext.put(key, newState[key]);
    }
  });

  return result; // Return the result of the next middleware/reducer
};

export default stateChangeMiddleware;
