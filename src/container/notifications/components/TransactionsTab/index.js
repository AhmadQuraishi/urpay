// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../../../api';
import _ from 'lodash';
import {ListView} from '../../../../components/ListView';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import Text from '../../../../components/Text';
import {Loader} from '../../../../components/Loader';

import {PrivateRoutes} from '../../../../routes/RoutesList';

import {SetNotificationsCounter} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {EmptyView} from '../../../../components/emptyView';
import {useFocusEffect} from '@react-navigation/core';
import IconsV2 from '../../../../components/IconsV2';
import NotificationRow from '../NotificationRow';
import ClearAllModal from '../ClearAllModal';
import {useNavigation} from '@react-navigation/core';
import {useStyle} from 'src/Theme/useStyle';

export const TransactionsTab = (props) => {
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const userWallets = useSelector(getUserWallets);
  const [isLoaderShowing, setIsLoaderShowing] = React.useState(false);

  const [data, setData] = React.useState(null);
  const [isClearModalOpen, setIsClearModalOpen] = React.useState(false);

  const pageDetails = React.useRef({
    pageNumber: 0,
    recordPerPage: 10,
    numberOfRecords: null,
  });

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [])
  );

  const onItemPress = (notificationId) => {
    const notificationDetails = _.find(data, {messageId: notificationId});
    if (!notificationDetails?.payload?.type) {
      return;
    }
    switch (notificationDetails?.payload?.type) {
      case 'RequestDetails':
        navigation.navigate(PrivateRoutes.DASHBOARD.RequestMoneyDetails, {
          id: notificationDetails?.payload?.id,
        });
        break;
      case 'ShowGroup':
        navigation.navigate(PrivateRoutes.EIDIYA.EIDIYA);
        break;
    }
  };

  const getTransactionsNotifications = async (pageNumber = 0) => {
    try {
      const response = await API.API_Calls.Notifications.notificationRetained({
        notificationMethod: 'INBOX',
        offset: pageNumber * 10 === 0 ? 0 : pageNumber * 10,
        limit: 10,
        relationType: API.CONSTANTS.NOTIFICATION_RELATION_TYPES.WALLET_NUM,
        relationValue: userWallets?.[0].id,
        includeDeletedMessages: 'N',
        includeReadMessages: 'Y',
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(
          SetNotificationsCounter(
            response.body.transactionsCountDetails.recordsCount
          )
        );

        pageDetails.current = {
          ...pageDetails.current,
          pageNumber: pageDetails.current.pageNumber,
          numberOfRecords: response.body.transactionsCountDetails.recordsCount,
        };
        setData([...(data || []), ...response.body.retainedMessagesList]);
        readAll();
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  React.useEffect(() => {
    const {pageNumber} = pageDetails.current;
    getTransactionsNotifications(pageNumber);
  }, []);

  const onLoadMore = async () => {
    const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;
    return new Promise(async (resolve) => {
      if (pageNumber * recordPerPage >= numberOfRecords) {
        resolve();
      } else {
        const newPageNumber = pageNumber + 1;
        getTransactionsNotifications(newPageNumber);
        pageDetails.current = {
          ...pageDetails.current,
          pageNumber: newPageNumber,
        };
        resolve();
      }
    });
  };

  const onRefresh = React.useCallback(async () => {
    return new Promise(async (resolve) => {
      await getTransactionsNotifications(0);
      pageDetails.current = {...pageDetails.current, pageNumber: 0};
      resolve();
    });
  }, []);

  const readAll = async () => {
    try {
      const response = await API.API_Calls.Notifications.notificationManage({
        functionId:
          API.CONSTANTS.NOTIFICATIONS_CLEAR_FUNCTIONS
            .CLEAR_ALL_USER_NOTIFICATIONS,
        messageReadFlag: true,
        mode: API.CONSTANTS.NOTIFICATION_MANAGE_MODE.ALL,
      });
      dispatch(SetNotificationsCounter(0));
    } catch (e) {
      Util.Functions.Logging(e, 'error');
    }
  };

  const clearAllConfirmation = () => {
    setIsClearModalOpen(true);
  };

  const clearAllAction = async () => {
    try {
      setIsLoaderShowing(true);
      const response = await API.API_Calls.Notifications.notificationManage({
        functionId:
          API.CONSTANTS.NOTIFICATIONS_CLEAR_FUNCTIONS
            .CLEAR_ALL_USER_NOTIFICATIONS,
        messageDeletedFlag: true,
        mode: API.CONSTANTS.NOTIFICATION_MANAGE_MODE.ALL,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('notifications.messages.2'), 'success'));
      }
      await onRefresh();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoaderShowing(false);
    }
  };

  const clearOneNotification = async (notificationId) => {
    try {
      setIsLoaderShowing(true);
      const response = await API.API_Calls.Notifications.notificationManage({
        functionId:
          API.CONSTANTS.NOTIFICATIONS_CLEAR_FUNCTIONS
            .CLEAR_SPECIFIC_NOTIFICATION,
        messageId: notificationId,
        messageDeletedFlag: true,
        mode: API.CONSTANTS.NOTIFICATION_MANAGE_MODE.SINGLE,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('Notification.Clear.SuccessMsg'), 'success'));
      }
      await onRefresh();
      setIsLoaderShowing(false);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setIsLoaderShowing(false);
    }
  };

  const renderItem = ({item, index}) => {
    return (
      <TouchableOpacity
        {...getTestId(
          'TouchableOpacity.fff153b8-79dd-4227-bfad-582c4967d314.' + index
        )}
        onPress={() => onItemPress(item.messageId)}
        key={`message::${item.messageId}`}>
        <NotificationRow
          {...getTestId(
            'NotificationRow.0bc23ef3-517f-40ad-a2ff-4338d5243aa8.' + index
          )}
          title={item.messageHeader}
          description={item.messageBody}
          date={item.date}
          isRead={item.readMessageFlg === 'Y'}
          onClick={() => clearOneNotification(item.messageId)}
          isSwipeable
          iconName={{read: 'TransactionRead', unRead: 'TransactionUnread'}}
        />
      </TouchableOpacity>
    );
  };

  const listHeader = () => {
    return (
      <View
        {...getTestId('View.4929f9f1-560d-47c6-ba60-8d09072479a2')}
        style={styles.listHeader}>
        {data?.length < 1 ? (
          <></>
        ) : (
          <View {...getTestId('View.3e617454-aadb-4f63-a78d-a96ed3404c6f')}>
            <View
              {...getTestId('View.23e3738f-7737-41fe-beaa-5d8340054ca7')}
              style={styles.clearAllContainer}>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.37e7414a-7ba7-4c11-bfc4-3f91ea457558'
                )}
                onPress={clearAllConfirmation}
                style={styles.clearAllButton}>
                <Text
                  {...getTestId('Text.0d572da2-45ae-4ad7-a445-28ac0291933a')}
                  size={4}
                  style={styles.clearAllText}
                  weight={'bold'}>
                  {t('notifications.clearAll')}
                </Text>
                <IconsV2
                  {...getTestId('IconsV2.fd2de13d-6097-420e-b103-dcf2b7108c6e')}
                  name="TrashRed"
                />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  };

  const EmptyComponent = (
    <EmptyView
      {...getTestId('EmptyView.354f307e-283b-47c5-84ce-673e2692cdd7')}
      containerStyle={styles.emptyContainer}
      descriptionStyle={styles.emptyDescription}
      titleStyle={styles.emptyTitle}
      icon={{name: 'NotificationsEmpty'}}
      title={t('Notification.Empty.Title')}
      description={t('Notification.Empty.Description')}
    />
  );

  return (
    <>
      <ListView
        {...getTestId('ListView.196877a4-68c9-4da6-8812-e9667082e82c')}
        listStyle={styles.listView}
        data={data}
        onLoadMore={onLoadMore}
        renderHeader={listHeader}
        renderComponent={renderItem}
        onRefresh={onRefresh}
        EmptyComponent={EmptyComponent}
      />
      <Loader
        {...getTestId('Loader.0c22d2d9-10d9-40e4-9fbd-57205549680a')}
        visible={isLoaderShowing}
      />
      <ClearAllModal
        {...getTestId('ClearAllModal.bcdd698d-fd43-4ac1-97ac-a2c53b19a9c9')}
        isOpen={isClearModalOpen}
        clearAll={clearAllAction}
        setIsClearModalOpen={setIsClearModalOpen}
      />
    </>
  );
};

export default TransactionsTab;

const style = (AppStylesV2) =>
  StyleSheet.create({
    listView: {
      backgroundColor: 'transparent',
      marginHorizontal: 6,
    },
    listHeader: {
      marginBottom: 8,
    },
    clearAllContainer: {
      alignItems: 'flex-end',
    },
    clearAllButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    clearAllText: {
      color: AppStylesV2.secondary_pink,
      marginEnd: 6,
    },
    emptyContainer: {
      paddingTop: 120,
    },
    emptyDescription: {
      width: 225,
    },
    emptyTitle: {
      marginBottom: 12,
    },
  });
