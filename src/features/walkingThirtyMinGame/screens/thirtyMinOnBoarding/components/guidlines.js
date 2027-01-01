import {t} from 'i18next';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

const Guidelines = ({text}) => {
  const {AppStylesV2} = useTheme();
  return (
    <View style={style.container}>
      <IconsV2 name="checkedLogo" fill={AppStylesV2.content_action_light} />
      <Text
        weight="bold"
        size="14"
        numberOfLines={3}
        color={AppStylesV2.content_heading}
        style={style.textStyle}>
        {t(text)}
      </Text>
    </View>
  );
};

export default Guidelines;

const style = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-start',
    paddingHorizontal: 12,
  },
  textStyle: {paddingEnd: 12},
});
