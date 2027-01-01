import {StyleSheet, View} from 'react-native';
import React from 'react';
import Images from 'src/components/images';
import {Util} from 'src/util';
import {TextV2} from 'urpay/components';
import {AppStylesV2} from 'src/AppV2.style';
import {useTranslation} from 'react-i18next';

const MtoHeaderLogo = (props) => {
  const {t} = useTranslation();

  function getIconPath() {
    if (props.mtoName === 'MoneyGram') {
      return 'MoneyGram';
    } else if (props.mtoName === 'H2H') {
      return 'H2H';
    } else if (props.mtoName === 'Transfast') {
      return 'transfast';
    } else if (props.mtoName === 'RIA') {
      return 'ria';
    } else if (props.mtoName === Util.Constants.TRANSFER_OPTIONS.WU) {
      return 'WU';
    }
  }

  function getMTOName() {
    if (props.mtoName === 'MoneyGram') {
      return t('MoneyGram.MTOs');
    } else if (props.mtoName === 'H2H') {
      return t('TahweelAlrajhi.MTOs');
    } else if (props.mtoName === 'Transfast') {
      return t('TRANSFAST.MTOs');
    } else if (props.mtoName === 'RIA') {
      return t('RIA.MTOs');
    } else if (props.mtoName === Util.Constants.TRANSFER_OPTIONS.WU) {
      return t('WesternUnion.MTOs');
    }
  }

  return (
    <View style={styles.container}>
      <Images
        name={getIconPath()}
        resizeMode={'contain'}
        width={52}
        height={52}
      />
      <TextV2
        style={{
          height: 30,
          verticalAlign: 'center',
        }}
        size={24}
        color={AppStylesV2.content_inverted}>
        {getMTOName()}
      </TextV2>
    </View>
  );
};

export default MtoHeaderLogo;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
