import {PropsWithChildren} from 'react';

// Helper type to extract enum keys
export type EnumKeys<T> = T extends Record<infer K, any> ? K : never;

export interface IScreenWithMultiStepsProps<
  T = Record<string, string>,
  S = Record<string, any>,
> extends PropsWithChildren {
  states?: S;
  scrollEnabled?: boolean;
  initialScreen?: T[keyof T];
  screenNames?: T;
  context: React.Context<MultiStepFlowContextType<T, S> | null>;
  overlay?: React.ReactNode;
}

export type MultiStepFlowContextType<
  T = Record<string, string>,
  S = Record<string, any>,
> = {
  states: S;
  goToNext: () => void;
  goToPrev: () => void;
  goToScreen: (screenName: T[keyof T], params?: object) => void;
  // Exits the flow entirely: pops the route rendering this multi-step flow
  // off its host navigator, landing on the screen that opened the flow.
  exitFlow: () => void;
  currentStep: number;
  currentScreen: T[keyof T] | null;
  screenOrder: T[keyof T][];
  canGoNext: boolean;
  canGoPrev: boolean;
  [key: string]: any;
} | null;
