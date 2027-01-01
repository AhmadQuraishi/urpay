import React from 'react';
import {t} from 'i18next';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {IInstruction} from 'src/features/gameContainer/interface/gameConfig.interface';
import FastImage from 'react-native-fast-image';

const SectionItem = ({iconUrl, title, subtitle}: IInstruction) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  return (
    <View style={style.container}>
      <FastImage source={{uri: iconUrl}} style={{height: 50, width: 50}} />
      <View style={style.textContainer}>
        <Text size={'16'} color={AppStylesV2.content_heading} numberOfLines={3}>
          {t(title)}
        </Text>
        <Text
          size={'12'}
          color={AppStylesV2.content_paragraph}
          numberOfLines={3}>
          {t(subtitle)}
        </Text>
      </View>
    </View>
  );
};

export default SectionItem;
