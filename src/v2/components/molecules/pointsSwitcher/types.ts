export type InputMode = 'POINTS' | 'AMOUNT';

export interface IPointsSwitcherProps {
  initialPoints?: string;
  initialAmount?: string;
  conversionRate: number;
  pointsBalance?: number;
  pointsLabel?: string;
  onPointsChange?: (points: string) => void;
  onAmountChange?: (amount: string) => void;
  onInputModeChange?: (mode: InputMode) => void;
  disabled?: boolean;
  style?: any;
}
