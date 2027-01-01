import React from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

export interface IPageProps {
  isHorizontal?: boolean;
  size?: number;
}

export const PageSpace: React.FC<IPageProps> = (props) => {
  const {AppStylesV2} = useTheme();
  const {size = AppStylesV2.page_padding, isHorizontal = false} = props;

  if (isHorizontal) {
    return <View style={{width: size}} />;
  } else {
    return <View style={{height: size}} />;
  }
};
