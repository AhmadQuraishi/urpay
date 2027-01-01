import React from 'react';
import {StyleSheet, View} from 'react-native';
import {PrivateRoutes} from 'src/routes/RoutesList';
import CustomContent from './CustomContent';
import BasicContent from './BasicContent';
import DefaultContent from './DefaultContent';
import LottieView from 'src/components/LottieView';
import getTestId from 'urpay/utils/getTestId';
import {style} from '../style';
import {useTheme} from 'src/Theme/useTheme';

const Content = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = style(props, AppStylesV2);

  return (
    <View style={pageStyle.container}>
      <LottieView
        {...getTestId('LottieView.577734e6-4acc-496b-bcf7-42a280a53093')}
        name={'SuccessAnimation'}
        style={[styles.lottieStyle, props.lottieStyle]}
      />
      {(() => {
        switch (props.screenName) {
          case PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY:
            return <CustomContent {...props} />;

          case PrivateRoutes.SADAD_MOI.SERVICES:
          case PrivateRoutes.DASHBOARD.CARD_ISSUANCE:
            return <BasicContent {...props} />;

          default:
            return <DefaultContent {...props} />;
        }
      })()}
    </View>
  );
};

const pageStyle = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Content;
