import {t} from 'i18next';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';

const TMLogo = () => {
  return (
    <View style={style.logo}>
      <View style={style.logoContainer}>
        <IconsV2 name="LiveWell" width={254} height={280} />
      </View>
      <Text weight="bold" size="24" align="center">
        {t('WRGame.Dash.Title')}
      </Text>
    </View>
  );
};

export default TMLogo;

const style = StyleSheet.create({
  logoContainer: {
    width: 254,
    height: 280,
  },
  logo: {
    alignItems: 'center',
    gap: 12,
  },
});
