// @flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';

import {PageSpace} from 'src/components';
import {AmountCurrency} from 'src/components/AmountCurrency';
import InsufficientBalanceModal from 'src/components/InsufficientBalanceModal';
import {ProgressBar} from 'src/components/ProgressBar';
import {SuggestedAmounts} from 'src/components/suggestedAmounts';
import Text from 'src/components/TextV2';
import {AmountInput} from 'src/container/addMoney/components/amount';
import Screen, {BottomStickyButton} from 'src/features/sadad/components';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import styles from './styles';
import useController from './useController';

function QRCashOutAmount(): React.Node {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();

  const {
    amountMultiple,
    amount,
    onEnterAmount,
    onPressNext,
    validating,
    limit,
    modalRef,
  } = useController();

  return (
    <Screen headerText={t('ATMCashWithdrawal.Header')}>
      <AmountInput
        value={amount}
        onChangeText={onEnterAmount}
        inputContainerStyle={style.input}
      />
      <Text
        color={AppStylesV2.content_paragraph}
        size={'12'}
        weight={'light'}
        align={'center'}>
        {t('CashATMs.Amount.Hint1', {value: amountMultiple})}
      </Text>
      <View style={style.progressBar}>
        <ProgressBar
          startColor={AppStylesV2.content_action}
          endColor={AppStylesV2.content_action}
          percentage={limit.percent}
          unfilledColor={AppStylesV2.background_light}
          style={style.borderRadius}
        />
      </View>
      <View style={style.amountText}>
        <Text color={AppStylesV2.content_body} size={'12'} weight={'light'}>
          {`${t('CashATMs.Amount.Hint2')}`}
        </Text>
        <AmountCurrency
          amountSize={12}
          currencySize={12}
          currencyColor={AppStylesV2.content_body}
          amountColor={AppStylesV2.content_body}
          amount={limit.totalDailyOutgoingRemainingLimit}
          currency={t('general.sar')}
          index={0}
        />
      </View>
      <BottomStickyButton
        onPress={onPressNext}
        label={'General.Next'}
        loading={validating}
        disabled={!amount || !(parseFloat(amount) > 0) || validating}
        withKeyboardHandling>
        <PageSpace size={16} />
        <SuggestedAmounts
          containerStyle={{justifyContent: 'space-between'}}
          setAmount={(val) => onEnterAmount(val)}
          amount={['50', '100', '200', '300']}
        />
      </BottomStickyButton>
      <InsufficientBalanceModal modalRef={modalRef} />
    </Screen>
  );
}

export default QRCashOutAmount;
