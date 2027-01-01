import React from 'react';
import {View} from 'react-native';
import FastImage from 'react-native-fast-image';
import Text from 'src/v2/components/atoms/text';
import {useTheme} from 'src/Theme/useTheme';
import style from '../styles';
import {useStyle} from 'src/Theme/useStyle';
import Image from 'src/v2/components/atoms/media/image';

interface BenefitItemProps {
  imageUri: string;
  title: string;
  description: string;
}

const BenefitItem: React.FC<BenefitItemProps> = ({
  imageUri,
  title,
  description,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <View style={styles.benefitItem}>
      <Image name={imageUri} style={styles.benefitItemIcon} />
      <View style={styles.benefitItemText}>
        <Text
          weight={'bold'}
          label={{key: title}}
          color={AppStylesV2.content_inverted}
          textSize={'S'}
        />
        <Text
          label={{key: description}}
          color={AppStylesV2.content_disabled}
          textSize={'XS'}
        />
      </View>
    </View>
  );
};

export default BenefitItem;
