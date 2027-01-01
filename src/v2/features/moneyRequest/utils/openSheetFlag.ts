// Module-level ref to track if bottom sheet should open
// This is needed because React Navigation doesn't pass params when navigating to an existing screen in the stack
let shouldOpenSheetRef = { current: false };

export const setShouldOpenSheet = (value: boolean) => {
  shouldOpenSheetRef.current = value;
};

export const getShouldOpenSheet = (): boolean => {
  return shouldOpenSheetRef.current;
};

export const resetShouldOpenSheet = () => {
  shouldOpenSheetRef.current = false;
};
