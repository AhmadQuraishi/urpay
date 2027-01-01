import {useEffect} from 'react';
import {getStoredThemes, setCurrentAppTheme} from 'src/Theme/util';

export const useThemeDebugger = () => {
  useEffect(() => {
    if (__DEV__) {
      import('reactotron-react-native').then((Reactotron) => {
        const subscriptions = (getStoredThemes() || [])
          .filter((theme) => theme.titleKey)
          .map((theme) =>
            Reactotron.default.onCustomCommand({
              command: theme.titleKey,
              handler: () => {
                setCurrentAppTheme(theme);
              },
              title: theme.id,
              description: theme.subtitleKey,
            })
          );
        return () => subscriptions.forEach((unsubscribe) => unsubscribe?.());
      });
    }
  }, []);

  return null;
};
