import React from 'react';
import {View} from 'react-native';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import style from '../styles';
import {useStyle} from 'src/Theme/useStyle';

interface PremiumHeaderProps {
  amount?: number;
}

const PremiumHeader: React.FC<PremiumHeaderProps> = ({amount = 100}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <>
      <View style={styles.headerLogoContainer}>
        <Icon height={150} width={150} name={'PremiumLogo'} />
      </View>
      <Icon
        height={36}
        width={132}
        name={'Premium'}
        style={{alignSelf: 'center', marginBottom: 8}}
      />
      <View style={styles.headerTextContainer}>
        <Text
          weight={'bold'}
          align={'center'}
          label={{key: 'neoC&P.PremiumP.Section1'}}
          color={AppStylesV2.content_inverted}
          textSize={'M'}
        />
        <Text
          align={'center'}
          label={{key: 'neoC&P.PremiumP.Des1'}}
          color={AppStylesV2.content_disabled}
          textSize={'XS'}
        />
        <View style={styles.headerAmountContainer}>
          <Text
            align={'center'}
            label={{key: 'neoC&P.PremiumP.Des2'}}
            color={AppStylesV2.content_disabled}
            textSize={'XS'}
          />
          <AmountLabel
            amount={Util.Functions.MoneyFormat(amount)}
            currency={'SAR'}
            amountSize="S"
            currencySize="S"
            decimalSize="S"
            textColor={AppStylesV2.content_inverted}
          />
          <Text
            align={'center'}
            label={{key: 'neoC&P.PremPlan.Label2'}}
            color={AppStylesV2.content_inverted}
            textSize={'XS'}
          />
        </View>
      </View>
    </>
  );
};

export default PremiumHeader;
