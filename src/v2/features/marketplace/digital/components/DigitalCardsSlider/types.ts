export type DigitalCardsSliderProps<T> = {
  data: T[];
  renderItem: (params: {item: T; index: number}) => void;
  gap?: number;
};
