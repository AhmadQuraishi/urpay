import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import moment from 'moment';
import {StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';

import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {ListView} from '../../../../components/ListView';
import {EmptyView} from '../../../../components/emptyView';
import {useTranslation} from 'react-i18next';
import NotificationRow from '../NotificationRow';

const PromotionsTab = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const [promotions, setPromotions] = useState(null);

  const pageDetails = React.useRef({
    pageNumber: 0,
    recordPerPage: 10,
    numberOfRecords: null,
  });

  const readAllPromotions = async () => {
    const todayObject = new Date();
    const formattedDate = moment(todayObject).format('YYYY-MM-DDTHH:mm:ss');

    await API.API_Calls.Notifications.promotionsManage({
      timeStamp: formattedDate,
    }).catch((e) => {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    });
  };

  useEffect(() => {
    return () => readAllPromotions();
  }, []);

  const getPromotions = async (pageNumber = 0) => {
    try {
      const response = await API.API_Calls.Notifications.promotionsRetained({
        offset: pageNumber * 10 === 0 ? 0 : pageNumber * 10,
        limit: 10,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        pageDetails.current = {
          ...pageDetails.current,
          pageNumber: pageDetails.current.pageNumber,
          numberOfRecords: response.body.transactionsCountDetails.recordsCount,
        };
        setPromotions([
          ...(promotions || []),
          ...response.body.promotionalMessagesList,
        ]);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  useEffect(() => {
    const {pageNumber} = pageDetails.current;
    getPromotions(pageNumber);
  }, []);

  const onLoadMore = async () => {
    return new Promise(async (resolve) => {
      const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;
      if (pageNumber * recordPerPage >= numberOfRecords) {
        resolve();
      } else {
        const newPageNumber = pageNumber + 1;
        await getPromotions(newPageNumber);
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
      await getPromotions(0);
      pageDetails.current = {...pageDetails.current, pageNumber: 0};
      resolve();
    });
  }, []);

  const renderItem = ({item, index}) => {
    return (
      <NotificationRow
        index={index}
        {...getTestId(
          'NotificationRow.7f632f05-e73a-465e-8424-579478742e5a.' + index
        )}
        title={item.messageHeader}
        description={item.messageBody}
        date={moment(item.receivedDate).format('MM.DD.YYYY')}
        key={`message::${item.messageId}`}
        isRead={item.readMessageFlg === 'Y'}
        iconName={{read: 'PromotionRead', unRead: 'PromotionUnread'}}
        isCollapsible
      />
    );
  };

  const EmptyComponent = (
    <EmptyView
      {...getTestId('EmptyView.b62eedc1-411d-4dde-88af-9a77bb0effc7')}
      containerStyle={styles.emptyContainer}
      descriptionStyle={styles.emptyDescription}
      titleStyle={styles.emptyTitle}
      icon={{name: 'NotificationsEmpty'}}
      title={t('Notification.Empty.Title')}
      description={t('Notification.Empty.Description')}
    />
  );

  return (
    <ListView
      {...getTestId('ListView.8e329147-335a-4fe2-aec6-914e76b4cfcc')}
      listStyle={styles.listView}
      data={promotions}
      onLoadMore={onLoadMore}
      renderComponent={renderItem}
      onRefresh={onRefresh}
      EmptyComponent={EmptyComponent}
    />
  );
};

const styles = StyleSheet.create({
  listView: {
    backgroundColor: 'transparent',
    marginHorizontal: 6,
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

export default PromotionsTab;
