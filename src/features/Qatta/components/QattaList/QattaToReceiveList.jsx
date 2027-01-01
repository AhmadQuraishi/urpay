// @flow
import type {Node} from 'react';
import React, {useCallback} from 'react';
import {StyleSheet} from 'react-native';
import {ListView} from 'src/components/ListView';
import {QattaToReceiveItem} from './QattaToReceiveItem';
import {EmptyQattaList} from './EmptyQattaList';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import type {
  ExpenseStatusType,
  SentExpense,
  GroupStatusType,
} from '../../api/splitwise.types';
import {EXPENSE_STATUSE, GROUP_STATUS} from '../../constants';
import {useQattaToReceiveList} from '../../hooks';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/routes/RoutesList';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
type Props = {
  groupId?: string,
  qattaStatus?: ExpenseStatusType,
  groupStatus?: GroupStatusType,
};

export const QattaToReceiveList = ({
  groupId = '1',
  groupStatus = GROUP_STATUS.ACTIVE,
  qattaStatus = EXPENSE_STATUSE.UNSETTLED,
}: Props): Node => {
  const {t} = useTranslation();
  const {navigate} = useNavigation();
  const safeAreaInsets = useSafeAreaInsets();
  const {AppStylesV2} = useTheme();
  const _style = useStyle(styles);
  const {list, loading, icons, refresh, loadMore} = useQattaToReceiveList(
    groupId,
    qattaStatus
  );

  const _naviagteToDetails = useCallback(
    (data: SentExpense) => {
      navigate(PrivateRoutes.EXPENSE.INDIVIDUAL_SENT_DETAILS, {
        expenseId: data.expenseId,
        RECEIVED_DETAILS: data,
        onRefreshReceived: refresh,
        groupId,
      });
    },
    [refresh, groupId]
  );

  const _createNewQatta = useCallback(() => {
    navigate(
      PrivateRoutes.EXPENSE[
        groupId === '1' ? 'CREATE_INDIVIDUAL_QATTA' : 'CREATE_GROUP_EXPENSE'
      ],
      {groupId}
    );
  }, []);

  return (
    <>
      <ListView
        data={list}
        isNoLineSeperater={true}
        keyExtractor={(item) => item.expenseId}
        renderComponent={({item}) => (
          <QattaToReceiveItem
            data={item}
            icons={icons}
            onAction={_naviagteToDetails}
          />
        )}
        isScrollEnabled={true}
        listContainerStyle={_style.container}
        listStyle={{backgroundColor: AppStylesV2.bg_color_1}}
        isDark={true}
        asFlatList={true}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator />
          ) : (
            <EmptyQattaList
              title={t('QattaN.NoSent.Title')}
              qattaStatus={qattaStatus}
            />
          )
        }
        onRefresh={refresh}
        onLoadMore={loadMore}
      />
      {qattaStatus === EXPENSE_STATUSE.UNSETTLED &&
        groupStatus === GROUP_STATUS.ACTIVE && (
          <Button
            containerStyle={[
              _style.action,
              {marginBottom: safeAreaInsets.bottom + 16},
            ]}
            label={t('AddNewQatta.Button')}
            action={_createNewQatta}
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
