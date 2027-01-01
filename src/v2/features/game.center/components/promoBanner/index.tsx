import React from 'react';
import {Pressable} from 'react-native';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Icon from 'src/v2/components/atoms/media/icon';

interface PromoBannerProps {
  onPress?: () => void;
}

const PromoBanner: React.FC<PromoBannerProps> = ({onPress}) => {
  const viewStyle = useStyle(styles);

  const content = (
    <View style={viewStyle.banner}>
      <View style={viewStyle.textContainer}>
        <Text
          label="Play non-stop with the ability to earn attempts"
          textSize="M"
          weight="bold"
          color={viewStyle.content_inverted}
        />
        <Text
          label="Play more, earn even more"
          textSize="S"
          color={viewStyle.content_inverted}
        />
      </View>
      <View>
        <Icon
          name={'RevampHeaderGame'}
          width={131}
          height={83}
          style={viewStyle.image}
        />
      </View>
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({pressed}) => [{opacity: pressed ? 0.9 : 1}]}>
        {content}
      </Pressable>
    );
  }

  return content;
};

export default React.memo(PromoBanner);
