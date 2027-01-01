import React from 'react';
import {View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';

const FindMe = ({onPress}) => {
  const {AppStylesV2} = useTheme();
  return (
    <TouchableOpacity
      onPress={() => {
        onPress();
      }}>
      <View
        style={[
          {
            height: 56,
            width: 56,
            borderRadius: 30,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: AppStylesV2.header_icon_background,
          },
        ]}>
        <IconsV2
          name={'Location'}
          height={24}
          fill={
            AppStylesV2.isDark
              ? AppStylesV2.content_inverted
              : AppStylesV2.content_action
          }
          width={24}
        />
      </View>
    </TouchableOpacity>
  );
};

export default FindMe;
