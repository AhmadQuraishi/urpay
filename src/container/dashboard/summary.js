// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './summary.style';
import {Dashboard_HeaderText} from './headerText';
import {AppStyles} from '../../App.style';
import {Tabs} from '../../components/Tabs';
import Card from '../../components/Card';
import {Section_Container} from '../../components/Section.Container';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useTranslation} from 'react-i18next';

type Props = {};
export const Dashboard_Summary = (props: Props): * => {
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const [activeTabIndex, setActiveTabIndex] = React.useState(0);
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    switch (activeTabIndex) {
      case 0:
        getTransactionsList();
        break;
      case 1:
        getRequestsList();
        break;
      case 2:
        break;
    }
  }, [activeTabIndex]);

  const share = (index, type: string) => {
    Util.Functions.Share(`Transaction Type: ${type}`);
    return;
    switch (type) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
        Util.Functions.Share(`
        Moneygram Transfer\n${data?.bottomContainer[2].key1} ${data?.bottomContainer[2].value1}\n
        ${data?.topContainer[1].key2}${data?.topContainer[1].value2}\n
        Transaction Reference Number: ${data?.topContainer[1].value1}\n
        ${data?.topContainer[2].key2} ${data?.topContainer[2].value2}\n
        ${data?.bottomContainer[4].key1}: ${data?.bottomContainer[4].value1}\n
        ${data?.bottomContainer[2].key3}: ${data?.bottomContainer[2].value2}\n`);
        break;
      default:
        Util.Functions.Share(`Transaction Type: ${type}`);
        break;
    }
  };

  // const dispute = (index: number) => {
  //   navigation.navigate(PrivateRoutes.CARDS.CARD_DISPUTE, {
  //     vpan: data[index].vpan,
  //     tLogID: data[index].transactionReferenceId,
  //     amountNotEdited: data[index].originalAmount.value,
  //     currency: data[index].originalAmount.currency,
  //     currencyCode: data[index].originalAmount.currency,
  //     accountNumber: data[index].accountNumber,
  //   });
  // };
  // const split = (index: number) => {
  //   console.log('DATA: ', data[index]);
  //   navigation.navigate(PrivateRoutes.DASHBOARD.SPLIT_BILL, {
  //     id: data[index].id,
  //   });
  // };
  //
  // const mg_cancel = () => {
  //   navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_CANCEL, {
  //     id: data.id,
  //   });
  // };
  //
  // const mg_amend = (index) => {
  //   navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_AMEND, {
  //     id: data[index].id,
  //     beneficiaryId: data[index].walletTransactionInfo.beneficiaryId,
  //     firstName: data[index].moneygramTransactionInfo.receiverFirstName,
  //     lastName: data[index].moneygramTransactionInfo.receiverLastName,
  //   });
  // };

  const details = (index: number) => {
    navigation.navigate(PrivateRoutes.CARDS.TRANSACTION_DETAILS, {
      txnId: data[index].id,
    });
  };

  const actionsList = (data, index) => {
    if (data === null) {
      return [];
    }
    switch (data.transactionRequestType) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM_REVERSAL:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_SARIE:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_REFUND:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.DEFAULT_CARD_ISSUANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PLATINUM_CARD_ISSUANCE:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.CLASSIC_CARD_ISSUANCE:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS:
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
      default:
        return [
          {
            label: t('general.share'),
            icon: 'Share',
            action: share.bind(this, index, data.transactionRequestType),
          },
          {
            label: t('general.details'),
            icon: 'Details',
            action: details.bind(this, index, data.transactionRequestType),
          },
        ];
    }
  };

  const expand = React.useCallback(() => {
    switch (activeTabIndex) {
      case 0:
        navigation.push(PrivateRoutes.DASHBOARD.TRANSACTIONS_LIST);
        break;
      case 1:
        navigation.navigate(PrivateRoutes.REQUEST_MONEY.LIST);
        break;
    }
  }, [activeTabIndex]);

  const onTabChange = (index: number) => {
    setActiveTabIndex(index);
  };

  const getRequestsList = async () => {
    try {
      setData(null);
      const response = await API.API_Calls.MoneyRequest.moneyRequestListInquiry(
        {
          limit: 3,
          offset: 0,
          onlyPending: true,
          requestUserRole: API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER,
        },
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const newData = Util.Functions.SortSectionListOnTitle(
          [],
          response.body.moneyRequests,
        );
        const txnList = [];
        for (let x = 0; x < response.body.moneyRequests.length; x++) {
          const dataToMerge = response.body.moneyRequests[x].data;
          txnList.push(...dataToMerge);
        }
        console.log('YYYY: ', txnList);
        setData(txnList);
      }
    } catch (e) {
      if (e.errorCode === 'E430075') {
        setData([]);
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  const getTransactionsList = async () => {
    try {
      setData(null);
      const data = [];
      const response = await API.API_Calls.Transfers.transactionHistory({
        offset: 0,
        limit: 3,
        walletNum: reduxState.UserDetails.wallets[0].id,
      });
      if (response.withError !== true) {
        for (let x = 0; x < response.body.transactions.length; x++) {
          const dataToMerge = response.body.transactions[x].data;
          data.push(...dataToMerge);
        }
        if (data.length === 0) {
          // props.modalRef.current.close();
        } else {
          setData(data);
        }
      }
    } catch (e) {
      setData([]);
    }
  };

  const imageRender = (item, title) => {
    return {
      icon: {
        name: item.requesterLogo
          ? Util.Functions.GetProfileImageURI(item.requesterLogo)
          : null,
        color: AppStyles.base_color_10,
      },
      label: item.requesterLogo ? undefined : title,
      type: item.requesterLogo ? 'img' : 'text',
      color: AppStyles.base_color_10,
      bg: Util.Functions.GetNameBgColor(title),
    };
  };

  const RenderItem = ({item, index}) => {
    if (item.status === 'REQUESTED') {
      const isAR = i18n.language === Util.Constants.LANGUAGES.AR;
      const title = isAR === true ? item.requesterNameAr : item.requesterNameEn;
      let icon = imageRender(item, title);
      return (
        <Section_Container
          style={{marginHorizontal: index === 1 ? 16 : 0}}
          title={title}
          disableDetails={true}
          status={'Money Request'}
          amount={Util.Functions.MoneyFormat(item.amount.value)}
          currency={item.amount.currency}
          icon={icon}
        />
      );
    } else {
      const showData = Util.Functions.GetTransactionListData(item);
      return (
        <Section_Container
          style={{marginHorizontal: index === 1 ? 16 : 0}}
          actions={actionsList(item, index)}
          title={showData.title}
          status={showData.subTitle}
          amount={showData.amount}
          currency={showData.currency}
          icon={{
            type: showData.logoType,
            bg: showData.icon?.bg,
            label: showData.title,
            icon: {name: showData.icon?.icon, color: showData.icon?.color},
          }}
        />
      );
    }
  };

  return (
    <View style={{paddingHorizontal: AppStyles.page_padding}}>
      <Card style={style.mainContainer}>
        <Dashboard_HeaderText
          title={t('dashboard.summary')}
          seeAllAction={expand}
        />
        <Tabs
          onPress={onTabChange}
          activeTab={activeTabIndex}
          items={[
            t('dashboard.transactions'),
            t('dashboard.requests'),
            t('dashboard.messagesLabel'),
          ]}
          type={1}
          color={AppStyles.primary_color_3}
          style={style.tabsStyle}
        />
      </Card>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        {data === null ? (
          <View style={{flex: 1}}>
            <ActivityIndicator
              size={'small'}
              color={AppStyles.primary_color_3}
            />
          </View>
        ) : (
          data.map((x, index) => (
            <RenderItem key={index} index={index} item={x} />
          ))
        )}
      </View>
    </View>
  );
};
