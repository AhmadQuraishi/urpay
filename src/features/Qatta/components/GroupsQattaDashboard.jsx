// @flow
import React, {useCallback, useState} from 'react';
import type {Node} from 'react';
import {GroupList, TitleSectionWithHistoryAction, TransactionSwitcher} from '.';
import {useTranslation} from 'react-i18next';
import {StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {GROUP_STATUS, QATTA_ROUTES} from '../constants';
import Button from 'src/components/ButtonV2';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {AppStylesV2} from 'src/AppV2.style';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

type Props = {};

export const GroupsQattaDashboard = ({}: Props): Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [transactions, setTransactions] = useState(null);
  const safeAreaInsets = useSafeAreaInsets();
  const _GetTransactions = useCallback(
    (transactions: {
      loading: boolean,
      totalToPay: number,
      totalToReceive: number,
    }) => {
      setTransactions(transactions);
    },
    []
  );
  const _navigateToHistory = useCallback(() => {
    navigation.navigate(QATTA_ROUTES.GROPUPS_HISTORY);
  }, []);

  const _CreateGroup = useCallback(() => {
    navigation.navigate(PrivateRoutes.EXPENSE.CREATE_GROUP);
  }, []);

  return (
    <>
      <TransactionSwitcher
        disabled={true}
        totalToPay={transactions?.totalToPay}
        totalToReceive={transactions?.totalToReceive}
        loading={transactions?.loading}
      />
      <TitleSectionWithHistoryAction
        title={t('QattaNeUi.QattaDash.Section')}
        action={_navigateToHistory}
      />
      <GroupList
        setTransactionsValues={_GetTransactions}
        groupStatus={GROUP_STATUS.ACTIVE}
      />
      <Button
        containerStyle={[
          styles.action,
          {marginBottom: safeAreaInsets.bottom + 16},
        ]}
        label={t('AddNewGroup.Button')}
        action={_CreateGroup}
      />
    </>
  );
};

const styles = StyleSheet.create({
  action: {
    margin: AppStylesV2.page_padding,
  },
});
