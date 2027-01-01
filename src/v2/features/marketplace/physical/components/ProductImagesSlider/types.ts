
export type ProductImagesSliderProps = {
  images: string[],
  template?: ProductImagesSliderTemplate,
  withPagination?: boolean,
};

export enum ProductImagesSliderTemplate {
  FULL_WIDTH = 'full_width',
  CONTAINED_WIDTH = 'contained_width',
}
