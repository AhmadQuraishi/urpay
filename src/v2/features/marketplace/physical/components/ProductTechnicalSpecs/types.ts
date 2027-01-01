import {StyleProp, ViewStyle} from 'react-native';

export type ItemSpec = {
  title: string;
  description: string;
};

export type ProductTechnicalSpecsProps = {
  specs: ItemSpec[];
  containerStyle?: StyleProp<ViewStyle>;
};
