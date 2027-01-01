import {useCallback, useContext, useEffect} from 'react';
import {initTheme} from 'src/Theme/util';
import {useAuthController} from 'src/v2/hooks/useAuthController';
import {RegistrationThroughParentContext} from '../../context';

/**
 * Success screen controller.
 *
 * Aligned with the other v2 success screens (e.g. changeMobileSuccess): the
 * primary action delegates to `useAuthController().navigationAction()`, which
 * refreshes the consumer upgrade rules and routes the user to the correct next
 * destination. Replaces the legacy `useFamilyTierController().navigationAction()`.
 */
const useController = () => {
  const flow = useContext(RegistrationThroughParentContext);
  const {navigationAction, navigationProcess} = useAuthController();

  // Reset the app theme back to the default on mount. During registration the
  // flow runs in a themed (dark) context, which makes ScreenWithSuccess render
  // its `DarkBackground` Lottie. Resetting here shows the light background,
  // matching the other v2 success screens.
  useEffect(() => {
    initTheme();
  }, []);

  const handleDone = useCallback(async () => {
    flow?.states?.reset();
    await navigationAction();
  }, [flow, navigationAction]);

  return {handleDone, isLoading: navigationProcess};
};

export default useController;
