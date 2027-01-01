import React from 'react';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

const DistanceItem = ({distance}) => {
  const {AppStylesV2} = useTheme();
  return (
    <View style={style.textIcon}>
      <IconsV2
        name="Location"
        height={12}
        width={12}
        fill={AppStylesV2.content_action_light}
      />
      <Text weight="bold" size="12">
        {distance + ' KM '}
      </Text>
    </View>
  );
};

export default DistanceItem;

const style = StyleSheet.create({
  textIcon: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
});
