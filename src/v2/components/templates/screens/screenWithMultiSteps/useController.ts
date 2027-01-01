import {useState, useMemo, useCallback, useEffect, useRef} from 'react';
import {StackActions} from '@react-navigation/native';
import type {NavigationProp} from '@react-navigation/native';

export interface UseControllerProps<
  T = Record<string, string>,
  S = Record<string, any>,
> {
  states?: S;
  initialScreen?: T[keyof T];
  screenNames?: T;
  children?: React.ReactNode;
}

export const useController = <
  T = Record<string, string>,
  S = Record<string, any>,
>({
  states = {} as S,
  initialScreen,
  screenNames,
  children,
}: UseControllerProps<T, S>) => {
  // Ref bound to the INNER Stack.Navigator (populated via screenListeners in
  // ScreenWithMultiSteps). Using the parent `useNavigation()` here would target
  // the wrong navigator and silently drop navigations to the step routes.
  const navRef = useRef<NavigationProp<Record<string, object | undefined>> | null>(
    null
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [currentScreen, setCurrentScreen] = useState<T[keyof T] | null>(null);

  // Get screen order from enum values or children
  const screenOrder = useMemo((): T[keyof T][] => {
    if (screenNames) {
      return Object.values(screenNames) as T[keyof T][];
    }

    if (!children || !Array.isArray(children)) return [];

    return children
      .filter((child: any) => child?.props?.name)
      .map((child: any) => child.props.name) as T[keyof T][];
  }, [children, screenNames]);

  const syncWithNavigation = useCallback(
    (screenName: string) => {
      const activeScreen = screenName as T[keyof T];
      const stepIndex = screenOrder.indexOf(activeScreen);
      if (stepIndex !== -1) {
        setCurrentStep(stepIndex);
        setCurrentScreen(activeScreen);
      }
    },
    [screenOrder]
  );

  // Initialize current screen
  useEffect(() => {
    if (screenOrder.length > 0) {
      const initial = initialScreen || screenOrder[0];
      setCurrentScreen(initial);
      setCurrentStep(screenOrder.indexOf(initial));
    }
  }, [screenOrder, initialScreen]);

  // Navigation methods
  const goToNext = useCallback(() => {
    if (currentStep < screenOrder.length - 1) {
      const nextStep = currentStep + 1;
      const nextScreen = screenOrder[nextStep];
      setCurrentStep(nextStep);
      setCurrentScreen(nextScreen);
      navRef.current?.dispatch(StackActions.push(nextScreen as never));
    }
  }, [currentStep, screenOrder]);

  const goToPrev = useCallback(() => {
    const navigationState = navRef.current?.getState();
    const activeScreen = navigationState?.routes[navigationState.index]
      ?.name as T[keyof T] | undefined;
    if (activeScreen === undefined) return;

    const activeStep = screenOrder.indexOf(activeScreen);
    if (activeStep > 0) {
      const previousScreen = screenOrder[activeStep - 1];
      setCurrentStep(activeStep - 1);
      setCurrentScreen(previousScreen);
      navRef.current?.dispatch(StackActions.pop());
    }
  }, [screenOrder]);

  const goToScreen = useCallback(
    (screenName: T[keyof T], params?: object) => {
      const stepIndex = screenOrder.indexOf(screenName);
      if (stepIndex !== -1) {
        setCurrentStep(stepIndex);
        setCurrentScreen(screenName);
        navRef.current?.dispatch(
          StackActions.push(screenName as never, params as never)
        );
      }
    },
    [screenOrder]
  );

  // Navigation state
  const canGoNext = currentStep < screenOrder.length - 1;
  const canGoPrev = currentStep > 0;

  // Exits the whole flow: pops the route that renders this multi-step flow
  // off the navigator hosting it, landing on the screen that opened the
  // flow. `navRef` holds the inner step-navigator's navigation object, so
  // its `.getParent()` is exactly that host navigator, one level up.
  //
  // The action is explicitly targeted at the host navigator's state key.
  // Screens such as `ScreenWithSuccess` block the initial removal with
  // `usePreventRemove` and then re-dispatch this same action from their own
  // navigation object, which belongs to the inner step-navigator. Without a
  // target, that re-dispatch gets handled by the inner navigator and merely
  // steps back inside the flow (e.g. to OTP) instead of leaving it. With a
  // target set, the inner navigator skips the action and bubbles it up.
  const exitFlow = useCallback(() => {
    const hostNavigation = navRef.current?.getParent();
    if (!hostNavigation) return;

    const target = hostNavigation.getState()?.key;

    hostNavigation.dispatch({...StackActions.pop(), target});
  }, []);

  // Get initial route name
  const getInitialRouteName = useCallback(() => {
    const initial = initialScreen || screenOrder[0];
    return initial as string;
  }, [initialScreen, screenOrder]);

  // Context value
  const contextValue = useMemo(
    () => ({
      states,
      goToNext,
      goToPrev,
      goToScreen,
      exitFlow,
      currentStep,
      currentScreen,
      screenOrder,
      syncWithNavigation,
      canGoNext,
      canGoPrev,
      ...states,
    }),
    [
      states,
      goToNext,
      goToPrev,
      goToScreen,
      exitFlow,
      currentStep,
      currentScreen,
      screenOrder,
      syncWithNavigation,
      canGoNext,
      canGoPrev,
    ]
  );

  return {
    contextValue,
    getInitialRouteName,
    screenOrder,
    currentStep,
    currentScreen,
    canGoNext,
    canGoPrev,
    navRef,
    syncWithNavigation,
  };
};
