import React from 'react';
import {View} from 'react-native';
import Text from 'src/v2/components/atoms/text';
import {useTheme} from 'src/Theme/useTheme';
import BenefitItem from './benefitItem';
import {PremiumConfigV2T} from 'src/util/types.remote-config';
import style from '../styles';
import {useStyle} from 'src/Theme/useStyle';
import Icon from 'src/v2/components/atoms/media/icon';

interface BenefitSectionProps {
  item: PremiumConfigV2T['benefits']['0'];
}

const BenefitSection: React.FC<BenefitSectionProps> = ({item}) => {
  const {AppStylesV2} = useTheme();
  const {header, list} = item;
  const styles = useStyle(style);

  return (
    <View style={styles.benefitSection}>
      <Icon name={'PremiumBenefitsBG'} style={styles.benefitSectionImage} />
      <View style={styles.benefitSectionContent}>
        <Text
          weight={'bold'}
          label={{key: header}}
          color={AppStylesV2.content_inverted}
          textSize={'M'}
        />
        {list.map((benefit, index) => (
          <BenefitItem
            key={index}
            imageUri={benefit.imageUri}
            title={benefit.title}
            description={benefit.description}
          />
        ))}
      </View>
    </View>
  );
};

export default BenefitSection;
