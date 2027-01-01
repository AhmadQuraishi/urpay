import React from 'react';
import {StyleSheet, View} from 'react-native';
import {PageDivider} from 'src/components/PageDivider';
import {AdContainer} from 'src/features/Advertisements';
import {getScreenHight} from 'urpay/utils/dimensionsUtil';
import {useTheme} from 'src/Theme/useTheme';

const Banner = (props) => {
  const {AppStylesV2} = useTheme();

  return (
    <View style={style.mainView}>
      {props.withBanner && props.success && (
        <View style={style.subView}>
          <PageDivider
            borderColor={AppStylesV2.background_light_10}
            style={style.pageDivider}
          />
          <AdContainer
            marginSize={64}
            screenName={props.screenName}
            onLoadAd={(filled) => {
              props.setSuccess(filled);
            }}
          />
        </View>
      )}
    </View>
  );
};

const style = StyleSheet.create({
  mainView: {
    maxHeight: getScreenHight(32),
  },
  subView: {marginTop: 16, marginBottom: 56},
  pageDivider: {marginBottom: 16},
});

export default Banner;
