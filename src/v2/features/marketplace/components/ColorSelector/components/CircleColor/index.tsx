import React from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import {useTheme} from 'src/Theme/useTheme';
import type {PointColorType} from './types';

const CircleColor = ({
  color,
  onSelectColor,
  isSelected = false,
  multiplySize = 1,
}: PointColorType) => {
  const size = 32 * multiplySize;
  const selectedPoint = 28 * multiplySize;
  const {AppStylesV2} = useTheme();
  const style = useStyle(() => styles(AppStylesV2, size, selectedPoint));
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onSelectColor}
      style={[style.container, isSelected && style.selectedContainer]}>
      <View
        style={[
          style.point,
          isSelected && style.selectedPoint,
          {
            backgroundColor: color,
          },
        ]}>
        <View
          style={[
            // style.opacityCoverCutStyle,
            {
              height: (isSelected ? selectedPoint : size) / 2,
            },
          ]}>
          <View
            style={[
              style.point,
              isSelected && style.selectedPoint,
              style.opacityCoverStyle,
            ]}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(CircleColor);
