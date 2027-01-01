interface IconConfig {
  icon: string;
  action: () => void;
  size: number;
}
export interface ScoreController {
  goBackToDashBoard: () => void;
  goToMoreAttempts: () => void;
  goBackToHome: () => void;
  palyAgaing: () => void;
  screenSize: {height: number; width: number};
  leftIcon: IconConfig;
  rightIcon: IconConfig;
}
