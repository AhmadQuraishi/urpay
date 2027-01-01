import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import styles from './style';

interface TagProps {
  text: string;
  textColor?: string;
  bgColor?: string;
  iconName?: string;
  style?: any;
}

export const Tag: React.FC<TagProps> = ({
  text,
  textColor,
  bgColor,
  iconName,
  style,
}) => {
  const viewStyle = useStyle(styles);

  return (
    <View
      style={[
        viewStyle.tagContainer,
        bgColor && {backgroundColor: bgColor},
        style,
      ]}>
      {iconName && (
        <>
          <Icon
            name={iconName}
            width={12}
            height={12}
            fill={textColor || viewStyle.tagTextColor}
          />
          <View style={viewStyle.tagIconSpacer} />
        </>
      )}
      <Text
        weight="regular"
        textSize="XXS"
        color={textColor || viewStyle.tagTextColor}
        label={text}
      />
    </View>
  );
};
