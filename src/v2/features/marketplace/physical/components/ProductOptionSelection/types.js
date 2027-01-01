// @flow

export type ProductOption = {
  id: string,
  text: string,
};

export type ProductOptionSelectionProps = {
  title: string,
  productOptions: ProductOption[],
  selectedOption: string | void,
  onOptionSelected: (id: string) => void,
};
