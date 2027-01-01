//@flow
import * as React from 'react';
import {View} from 'react-native';

import {AmountCurrency} from 'src/components/AmountCurrency';
import Text from 'src/components/TextV2';
import style from './styles';

import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {memo} from 'react';
import {useSelector} from 'react-redux';
import {getUserAvailableBalance} from 'src/redux/redux.selectors';
import {useTranslation} from 'react-i18next';

type Props = {
  dueBalance: number,
};

const OutgoingHoldBalance = ({dueBalance}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const availableBalance = useSelector(getUserAvailableBalance);
  const {t} = useTranslation();

  return (
    <View style={styles.amountInfo}>
      <Text size={'12'} color={AppStylesV2.content_inverted}>
        {t('TransList.DueAmounts.Hint2')}
      </Text>
      <AmountCurrency
        index={0}
        currency={t('general.sar')}
        amount={availableBalance < 0 ? Math.abs(availableBalance) : 0}
        amountColor={AppStylesV2.content_inverted}
        currencyColor={AppStylesV2.content_inverted}
        currencyStyle={styles.currency}
        containerStyle={{alignItems: 'flex-start'}}
        amountSize={40}
        currencySize={32}
      />
      <View style={styles.pendingBalance}>
        <Text size={'14'} color={AppStylesV2.secondary_yellow}>
          {t('TransList.DueAmounts.Hint1')}
        </Text>
        <AmountCurrency
          currency={t('general.sar')}
          amount={dueBalance}
          amountColor={AppStylesV2.secondary_yellow}
          currencyColor={AppStylesV2.secondary_yellow}
          amountSize={14}
          decimalSize={14}
          currencySize={12}
          index={2}
        />
      </View>
    </View>
  );
};

export default memo(OutgoingHoldBalance);
