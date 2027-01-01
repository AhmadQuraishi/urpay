import React from 'react';
import {View} from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import {style} from '../style';
import ContentWrapper from './ContentWrapper';
import {useTheme} from 'src/Theme/useTheme';

const Container = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = style({props}, AppStylesV2);

  return (
    <ContentWrapper>
      <View
        {...getTestId('View.08bbe641-ff38-464b-83cc-c3d094445e43')}
        style={{...styles.semiCirclesView, flex: 1, ...props.customStyles}}>
        {props.children}
      </View>
    </ContentWrapper>
  );
};

export default Container;
