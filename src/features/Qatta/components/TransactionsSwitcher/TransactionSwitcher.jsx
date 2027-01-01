// @flow
import React, { useCallback } from 'react';
import { View } from 'react-native';
import { styles } from './transactionSwitcher.style';
import { useTranslation } from 'react-i18next';
import { TransactionItem } from './TransactionItem';
import type { Node } from 'react';
import { useStyle } from 'src/Theme/useStyle';

type props = {
  disabled: boolean,
  isQattaToPay: boolean,
  onSwitch: (isQattaToPay: boolean) => void,
  totalToPay: number,
  totalToReceive: number,
  loading: boolean,
};

export const TransactionSwitcher = ({
  disabled,
  isQattaToPay,
  onSwitch,
  totalToReceive,
  totalToPay,
  loading,
}: props): Node => {
  const { t } = useTranslation();
  const _style = useStyle(styles);

  const _onTransactionPay = useCallback(() => {
    onSwitch(true);
  }, []);
  const _onTransactionReceive = useCallback(() => {
    onSwitch(false);
  }, []);

  return (
    <View
      style={[_style.mainContainer, disabled && _style.disabledMainContainer]}
    >
      <TransactionItem
        title={t('QattaNeUi.QattaDash.Hint4')}
        amount={totalToReceive}
        iconName="receiveMoney"
        active={!isQattaToPay}
        onPress={_onTransactionReceive}
        disabled={disabled}
        loading={loading}
      />
      <View style={_style.spaceH} />
      <TransactionItem
        title={t('QattaNeUi.QattaDash.Hint3')}
        amount={totalToPay}
        iconName="sendMoneyQatta"
        active={isQattaToPay}
        onPress={_onTransactionPay}
        disabled={disabled}
        loading={loading}
      />
    </View>
  );
};
