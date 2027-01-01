// @flow
import React, {useCallback, useState} from 'react';
import type {Node} from 'react';
import {TitleSectionWithHistoryAction} from './TitleSectionWithHistoryAction';
import {TransactionSwitcher} from './';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {GROUP_STATUS, QATTA_ROUTES} from '../constants';
import {useQattaTransactions} from '../hooks';
import {QattaToPayList} from './QattaList/QattaToPayList';
import {QattaToReceiveList} from './QattaList/QattaToReceiveList';
import {EXPENSE_STATUSE} from '../constants';
import type {GroupStatusType} from '../api/splitwise.types';

type Props = {
  groupId: string,
  groupStatus?: GroupStatusType,
};

export const SingleQattaDashboard = ({
  groupId = '1',
  groupStatus = GROUP_STATUS.ACTIVE,
}: Props): Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [isQattaToPay, setisQattaToPay] = useState(false); // to switch between Paid and received qatta
  const {totalToPay, totalToReceive, loading} = useQattaTransactions(groupId);

  const _onSwitchTransactions = useCallback((value: boolean) => {
    // to switch between Paid and received qatta
    setisQattaToPay(value);
  }, []);

  const _navigateToHistory = useCallback(() => {
    navigation.navigate(QATTA_ROUTES.QATTA_HISTROY, {isQattaToPay, groupId});
  }, [isQattaToPay]);

  return (
    <>
      <TransactionSwitcher
        totalToPay={totalToPay}
        totalToReceive={totalToReceive}
        loading={loading}
        onSwitch={_onSwitchTransactions}
        isQattaToPay={isQattaToPay}
      />
      <TitleSectionWithHistoryAction
        title={t('QattaNeUi.FriendsUnpaid.Section')}
        action={_navigateToHistory}
      />
      {isQattaToPay ? (
        <QattaToPayList
          groupId={groupId}
          qattaStatus={EXPENSE_STATUSE.UNSETTLED}
        />
      ) : (
        <QattaToReceiveList
          groupId={groupId}
          qattaStatus={EXPENSE_STATUSE.UNSETTLED}
          groupStatus={groupStatus}
        />
      )}
    </>
  );
};
