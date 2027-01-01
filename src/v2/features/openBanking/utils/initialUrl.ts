import {Linking} from 'react-native';

// The root NavigationContainer remounts on every login/logout (key={authMode})
// and React Navigation re-reads Linking.getInitialURL() on each mount. iOS keeps
// returning the launch URL for the whole process and Android returns the last
// intent, so after the consent flow logs the user out the handled deeplink would
// be saved again and replayed on the next login. Only hand it out once.
let isInitialUrlConsumed = false;

export const getInitialURLOnce = (): Promise<string | null> => {
  if (isInitialUrlConsumed) {
    return Promise.resolve(null);
  }
  isInitialUrlConsumed = true;

  return Promise.race([
    Linking.getInitialURL(),
    // Same 150ms fallback React Navigation uses by default:
    // https://github.com/facebook/react-native/issues/25675
    new Promise<null>((resolve) => setTimeout(() => resolve(null), 150)),
  ]);
};
