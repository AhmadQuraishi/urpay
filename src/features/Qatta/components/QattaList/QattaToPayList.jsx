// @flow
import type {Node} from 'react';
import React, {useCallback} from 'react';
import {StyleSheet} from 'react-native';
import {ListView} from 'src/components/ListView';
import {QattaToPayItem} from './QattaToPayItem';
import {EmptyQattaList} from './EmptyQattaList';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import type {
  ExpenseStatusType,
  ReceivedExpenseQatta,
} from '../../api/splitwise.types';
import {EXPENSE_STATUSE} from '../../constants';
import {useQattaToPayList} from '../../hooks';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';
import Button from 'src/components/ButtonV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

type Props = {
  groupId?: string,
  qattaStatus?: ExpenseStatusType,
};

export const QattaToPayList = ({
  groupId = '1',
  qattaStatus = EXPENSE_STATUSE.UNSETTLED,
}: Props): Node => {
  const {t} = useTranslation();
  const {navigate} = useNavigation();
  const safeAreaInsets = useSafeAreaInsets();
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);
  const {loading, list, loadMore, refresh} = useQattaToPayList(
    groupId,
    qattaStatus
  );

  const _naviagteToDetails = useCallback(
    (data: ReceivedExpenseQatta) => {
      navigate(PrivateRoutes.EXPENSE.INDIVIDUAL_RECEIVED_DETAILS, {
        expenseId: data.expenseId,
        RECEIVED_DETAILS: data,
        onRefreshReceived: refresh,
        groupId,
      });
    },
    [refresh, groupId]
  );

  const _multiplePay = useCallback(() => {
    navigate(PrivateRoutes.EXPENSE.PAY_MULTIPlE_EXPENSE, {
      receivedShares: list,
      onRefreshReceived: refresh,
      groupId,
    });
  }, [refresh, list, groupId]);

  return (
    <>
      <ListView
        data={list}
        isNoLineSeperater={true}
        keyExtractor={(item) => item.expenseId}
        renderComponent={({item}) => (
          <QattaToPayItem data={item} onAction={_naviagteToDetails} />
        )}
        isScrollEnabled={true}
        listContainerStyle={_styles.container}
        listStyle={{backgroundColor: AppStylesV2.bg_color_1}}
        isDark={true}
        asFlatList={true}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator />
          ) : (
            <EmptyQattaList
              title={t('QattaN.NoReceived.Title')}
              qattaStatus={qattaStatus}
            />
          )
        }
        onRefresh={refresh}
        onLoadMore={loadMore}
      />
      {qattaStatus === EXPENSE_STATUSE.UNSETTLED && list?.length > 1 && (
        <Button
          containerStyle={[
            _styles.action,
            {marginBottom: safeAreaInsets.bottom + 16},
          ]}
          label={t('PayMultipleRequests.Button')}
          action={_multiplePay}
        />
      )}
    </>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.bg_color_1,
      paddingBottom: 20,
    },
    action: {
      margin: AppStylesV2.page_padding,
    },
  });
