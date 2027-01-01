import {ProductSourceType} from 'src/v2/features/marketplace/api/marketplace.types';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {StyleProp, TextStyle} from 'react-native';

export type CategoriesListProps = {
  onCategoryPressed?: (item: {
    id: string;
    name: string;
    image?: string;
  }) => void;
  selectedCategoryId?: string;
  selectedBrandId?: string;
  textStyle?: StyleProp<TextStyle>;
  invertSkeletonColors?: boolean;
  title?: LabelTranslationType;
  productSourceType?: ProductSourceType;
  limit?: number;
  fetchBrandListOnCategorySelection?: boolean;
  onBrandPressed?: (item: {id: string; name: string; image?: string}) => void;
  mainMenu?: boolean;
};
