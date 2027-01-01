import { ColorValue } from 'react-native';

type PointColorType = {
  color: ColorValue,
  isSelected?: boolean,
  onSelectColor: () => {},
  multiplySize: number,
};

export type { PointColorType };
