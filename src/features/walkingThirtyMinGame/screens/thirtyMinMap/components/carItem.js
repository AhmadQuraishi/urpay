import React from 'react';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

const CarItem = ({time}) => {
  const {AppStylesV2} = useTheme();

  return (
    <View style={style.textIcon}>
      <IconsV2
        name="CarV2"
        height={12}
        width={12}
        fill={AppStylesV2.content_action_light}
      />
      <Text weight="bold" size="12">
        {time + ' Min '}
      </Text>
    </View>
  );
};

export default CarItem;

const style = StyleSheet.create({
  textIcon: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
});
