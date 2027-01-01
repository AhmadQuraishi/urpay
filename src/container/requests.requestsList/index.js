// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {DeviceEventEmitter, View, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {ListView} from '../../components/ListView';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ManageRequest} from './manageRequest';
import {PrivateRoutes} from '../../routes/RoutesList';

import {useFocusEffect} from '@react-navigation/native';
import {RequestDetails} from './requestDetails';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import PageContainer from '../../components/PageContainer';
import HeaderWithTab from '../../components/HeaderWithTab/HeaderWithTab';

import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getUserAvailableBalance,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import {SummeryPageWrapper} from '../../components/summaryWrapper';
import {useNavigation} from '@react-navigation/core';
import {RequestMoney} from '../../components/kidRequestMoney/requestMoney';
import InsufficientBalanceModal from 'src/components/InsufficientBalanceModal';
import {searchSavedContacts} from 'urpay/utils/FUNC/contactUtils';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const Requests_RequestList = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();

  const availableBalance = useSelector(getUserAvailableBalance);
  const tierDetails = useSelector(getUserTierDetails);
  const [data, setData] = React.useState(null);
  const requestMoneyRef = React.useRef();
  const insufficientBalRef = React.useRef();

  const [selectedTabIndex, setSelectedTabIndex] = React.useState(
    props?.route?.params?.requestUserRole === 'REQUESTER' ? 1 : 0
  );
  const [actionType, setActionType] = React.useState<{
    type: null | 'approve' | 'reject' | 'cancel',
    id?: string,
  }>(null);
  const searchValues = React.useRef<{
    onlyPending: boolean,
    requestUserRole: string,
  }>({
    onlyPending: true,
    requestUserRole: props?.route?.params?.requestUserRole
      ? props.route.params.requestUserRole
      : API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER,
  });
  const navigation = useNavigation();
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  // Update the requestUserRole depends on initial activeTap
  React.useEffect(() => {
    if (selectedTabIndex == 1) {
      searchValues.current.requestUserRole =
        API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER;
    } else {
      searchValues.current.requestUserRole =
        API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER;
    }
  }, [selectedTabIndex]);

  useFocusEffect(
    React.useCallback(() => {
      onUpdateClosed(true);
    }, [])
  );
  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const callAPI = async (pageNumber = 0) => {
    try {
      if (pageNumber === 0) {
        setData(null);
      }
      const response = await API.API_Calls.MoneyRequest.moneyRequestListInquiry(
        {
          limit: 20,
          offset: 0,
          onlyPending: false,
          requestUserRole: searchValues.current.requestUserRole,
        }
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setData([...(data || []), ...response.body.moneyRequests]);
      }
    } catch (e) {
      if (e.errorCode === 'E430075') {
        setData([]);
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  /**
   * this api should not called because there is not pagination in the API
   * @type {function(): Promise<R>}
   */
  // const onLoadMore = React.useCallback(async () => {
  //   return new Promise(async (resolve) => {
  //     resolve();
  //   });
  // }, []);

  const onRefresh = React.useCallback(async () => {
    return new Promise(async (resolve) => {
      //get list and start from page 0
      await callAPI(0);
      // pageDetails.current = {...pageDetails.current, pageNumber: 0};
      resolve();
    });
  }, []);

  /**
   * Change selected tab
   * */
  const onTabChanged = React.useCallback(
    async (selectedIndex) => {
      if (selectedIndex !== selectedTabIndex) {
        setSelectedTabIndex(selectedIndex);
        switch (selectedIndex) {
          case 0:
            //all transaction
            searchValues.current.requestUserRole =
              API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER;
            await callAPI(0);
            break;
          case 1:
            searchValues.current.requestUserRole =
              API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER;
            await callAPI(0);
            break;
          default:
            searchValues.current.requestUserRole =
              API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER;
            await callAPI(0);
        }
      }
    },
    [selectedTabIndex]
  );

  const onSearch = React.useCallback(
    async (values: {dateFrom?: string, dateTo?: string, type?: string}) => {
      searchValues.current.dateTo = values.dateTo;
      searchValues.current.dateFrom = values.dateFrom;
      searchValues.current.txnType = values.type;
      await callAPI(0);
    },
    [searchValues.current]
  );

  const manageRequest = (
    id: string,
    amount: string,
    type: string,
    title: string,
    image: string
  ) => {
    if (type === 'approve' && availableBalance < parseFloat(amount)) {
      insufficientBalRef?.current?.open('top');
      return;
    }
    props.navigation.navigate(
      PrivateRoutes.DASHBOARD.ManageRequestFromRequestList,
      {
        type: type,
        id: id,
        amount: amount,
        name: title,
        image: image,
      }
    );
  };

  const onUpdateClosed = React.useCallback(async (withRefresh) => {
    if (withRefresh === true) {
      setActionType(null);
      await callAPI(0);
    } else {
      setActionType(null);
    }
  }, []);

  const imageRender = React.useCallback(
    (item, title) => {
      if (
        searchValues.current.requestUserRole ===
        API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER
      ) {
        return {
          icon: item.receiverLogo
            ? Util.Functions.GetProfileImageURI(item.receiverLogo)
            : null,
          logoType: item.receiverLogo ? 'img' : 'text',
          color: AppStylesV2.content_disabled,
          bg: Util.Functions.GetNameBgColor(title),
        };
      }
      return {
        icon: item.requesterLogo
          ? Util.Functions.GetProfileImageURI(item.requesterLogo)
          : null,
        logoType: item.requesterLogo ? 'img' : 'text',
        color: AppStylesV2.content_inverted,
        bg: Util.Functions.GetNameBgColor(title),
      };
    },
    [selectedTabIndex]
  );

  const itemRender = ({item, index}) => {
    const actionsList = [];
    const isIncomingTabSelected = selectedTabIndex === 0;
    const itemStatus = item.status;
    const isAR = i18n.language === Util.Constants.LANGUAGES.AR;
    let title;
    if (isIncomingTabSelected === true) {
      title =
        searchSavedContacts(item.requesterMobileNumber) ??
        (isAR === true ? item.requesterNameAr : item.requesterNameEn);
    } else {
      title =
        searchSavedContacts(item.receiverMobileNumber) ??
        (isAR === true ? item.receiverNameAr : item.receiverNameEn);
    }

    if (
      isIncomingTabSelected === true &&
      itemStatus === API.CONSTANTS.REQUEST_MONEY_LIST_STATUSES.REQUESTED
    ) {
      actionsList.push(
        {
          label: t('requests.approve'),
          action: manageRequest.bind(
            this,
            item.id,
            item.amount.value,
            'approve',
            title,
            item.receiverLogo
          ),
          icon: 'Accept',
        },
        {
          label: t('requests.reject'),
          action: manageRequest.bind(
            this,
            item.id,
            item.amount.value,
            'reject',
            title,
            item.receiverLogo
          ),
          icon: 'Cancel',
        }
      );
    } else if (
      isIncomingTabSelected === false &&
      itemStatus === API.CONSTANTS.REQUEST_MONEY_LIST_STATUSES.REQUESTED
    ) {
      actionsList.push({
        label: t('requests.cancelButt'),
        action: manageRequest.bind(this, item.id, 'cancel'),
        icon: 'Cancel',
      });
    }

    let icon = imageRender(item, title);

    return (
      <ListView_FlatListItemTransactional
        index={index}
        {...getTestId(
          'ListView_FlatListItemTransactional.7656a4c8-a331-4c60-b346-a5a734b66e08' +
            index
        )}
        id={item.id}
        iconType={icon.logoType}
        leftIcon={icon?.icon}
        iconSettings={{
          bg: icon?.bg,
          iconColor: icon?.color,
        }}
        firstRow={{
          leftValue: title,
          rightValue: {
            val: Util.Functions.MoneyFormat(item.amount.value),
            currency: item.amount.currency,
          },
        }}
        secRow={{
          leftValue: t(`requests.requestStatus.${item.status}`),
          rightValue: item.timeFormat,
        }}
        transactionType={
          isIncomingTabSelected ? Util.Constants.TRANSACTION_TYPES.DEBIT : null
        }>
        <RequestDetails
          {...getTestId(
            'RequestDetails.4a1766a0-e84b-4424-acd4-2c3fb8a5cc4a' + index
          )}
          actions={actionsList}
          id={item.id}
        />
      </ListView_FlatListItemTransactional>
    );
  };

  return (
    <View
      {...getTestId('View.4586ebfb-75ea-4e4c-b5da-1f6e838ec470')}
      style={styles.container}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.f8e95e56-e50e-4cad-89ed-dfb8e3ae0833'
        )}>
        <HeaderWithTab
          {...getTestId('HeaderWithTab.18690929-de28-46a2-be1f-4f372eb8f792')}
          activeIndex={selectedTabIndex}
          onTabChange={onTabChanged}
          headerTitle={t('MoneyRequests.Header')}
          tabs={[t('Received.Tab'), t('Sent.Tab')]}
        />
        <PageContainer
          {...getTestId('PageContainer.eea9d86d-412d-4f6a-a895-5f38d96c52c5')}
          withScroll={false}
          withBottomPadding={true}>
          <PageSpace
            {...getTestId('PageSpace.0eddef4c-c556-46d0-982c-b1fae914ebf6')}
          />
          <View
            {...getTestId('View.aaac7b76-5332-4788-8b61-8cca48149c57')}
            style={{flex: 1}}>
            {
              /*show the list*/
              data === null ? (
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.d6c97056-9e35-46a3-9c82-53f0e0a4b25d'
                  )}
                />
              ) : (
                <ListView
                  {...getTestId(
                    'ListView.3c09a941-0455-48f4-8673-c33a7381c256'
                  )}
                  data={data}
                  extraData={availableBalance}
                  isSectionList={false}
                  renderComponent={itemRender}
                  onRefresh={onRefresh}
                />
              )
            }
          </View>
          {actionType !== null && (
            <ManageRequest
              {...getTestId(
                'ManageRequest.9fb3be57-1ef2-47d3-8a87-b386c91170d8'
              )}
              id={actionType.id}
              type={actionType.type}
              refresh={onUpdateClosed.bind(this, true)}
              onClose={onUpdateClosed}
            />
          )}
        </PageContainer>
      </SummeryPageWrapper>
      <RequestMoney
        {...getTestId('RequestMoney.e6661739-8c2b-4080-9e65-89ce17dcf9ea')}
        ref={requestMoneyRef}
        onClose={() => {
          navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        }}
      />
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.e6661739-8c2b-4080-9e65-89ce17dcf9ea'
        )}
        modalRef={insufficientBalRef}
        onPressEditAmount={() => insufficientBalRef?.current?.close()}
        onPressAddMoney={() => {
          insufficientBalRef?.current?.close();
          setTimeout(() => {
            if (tierDetails.code === 'FAMILY') {
              requestMoneyRef.current.open('top');
            } else {
              DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
            }
          }, 500);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
