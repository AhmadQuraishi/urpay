import * as React from 'react';
import AppContext, {OPEN_BANKING_ONBOARDING_SEEN} from 'src/util/AppContext';

// Persisted through AppContext so onboarding shows once per device.
export const isDashboardOnboardingSeen = (): boolean =>
  AppContext.get(OPEN_BANKING_ONBOARDING_SEEN, true) === true;

export const markDashboardOnboardingSeen = (): void =>
  AppContext.put(OPEN_BANKING_ONBOARDING_SEEN, true, true);

export const useDashboardOnboardingGate = () => {
  // Read once on mount so the initial route doesn't flip if onboarding is
  // completed while the stack is open.
  const [hasSeenOnboarding] = React.useState(isDashboardOnboardingSeen);

  return {hasSeenOnboarding};
};
