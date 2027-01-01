import React from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import CircleColor from './components/CircleColor';
import {styles} from './styles';
import type {ColorSelectorType} from './types';
import Text from 'src/v2/components/atoms/text';

function ColorSelector({
  multiplySize = 1,
  data = [],
  onSelectColor,
  selectedIndex = -1,
  title = undefined,
  colorsContainerStyles,
}: ColorSelectorType) {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <View style={style.mainContainer}>
      {title && (
        <Text
          label={title}
          textSize="M"
          style={style.titleStyle}
          color={AppStylesV2.new_color_72}
        />
      )}
      <View style={[{flexDirection: 'row'}, colorsContainerStyles]}>
        {data?.length > 0 &&
          data.map((item, index) => (
            <CircleColor
              color={item}
              isSelected={selectedIndex === index}
              onSelectColor={() => onSelectColor(index)}
              multiplySize={multiplySize}
            />
          ))}
      </View>
    </View>
  );
}

export default React.memo(ColorSelector);
