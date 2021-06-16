// @flow
import * as React from 'react';
import {DeviceEventEmitter, NativeEventEmitter, View} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView} from '../../components/ListView';
import {PrivateRoutes} from '../../routes/RoutesList';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import type {SearchValuesType} from '../cards.transactions/search';
import moment from 'moment';
import Card from '../../components/Card';
import style from './walletTransactions.style';
import Text from '../../components/Text';
import {Button_Icon} from '../../components/Button.Icon';
import {Tabs} from '../../components/Tabs';
import {TransactionSearch} from './search';

type Props = {
  cardId: string,
};
export const _AccountTransactions = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t, i18n} = useTranslation();
  const [data, setData] = React.useState(null);
  const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
  const [showFilter, setShowFilter] = React.useState(false);
  const [checked, setChecked] = React.useState([]);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  //used to show the loader over the page(on clear all for example)

  const [isLoaderShowing, setIsLoaderShowing] = React.useState(false);
  const searchValues = React.useRef<SearchValuesType>({});
  const pageDetails = React.useRef<{
    pageNumber: number,
    recordPerPage: number,
    numberOfRecords: null | number,
  }>({
    pageNumber: 1,
    recordPerPage: 10,
    numberOfRecords: null,
  });

  React.useEffect(() => {
    console.log('props.cardDetails');
    console.log(props.cardDetails);
    const {pageNumber} = pageDetails.current;
    callAPI(pageNumber);

    const refreshList = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.CURRENCY_ADDED,
      callAPI,
    );
    return () => {
      refreshList.remove();
    };
  }, []);

  const callAPI = async (pageNumber = 1) => {
    try {
      if (pageNumber === 0) {
        setData(null);
      }

      const response = await API.API_Calls.Cards.creditCardTransactionsInquiry({
        cardId: searchValues.current.type
          ? searchValues.current.type
          : props.cardId,
        pageSize: pageDetails.current.recordPerPage,
        //pageDetails.current.pageNumber,
        pageNumber: pageNumber,
        transactionDateFrom: searchValues.current.dateFrom?.format(
          'YYYY-MM-DD',
        ),
        transactionDateTo: searchValues.current.dateTo?.format('YYYY-MM-DD'),
        creditDebitFlag: searchValues.current.sign,
        CategoryCodeList: selectedTransactionTypes
          ? selectedTransactionTypes
          : undefined,
      });
      console.log(response.body.CreditCardTransactionList);
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        //update number of records
        pageDetails.current = {
          ...pageDetails.current,
          numberOfRecords: response.body.PageDetails.TotalNumberOfResults,
        };

        //const newData = Util.Functions.SortSectionListOnTitle(pageNumber === 0 ? [] : data, response.body.transactions);
        setData([...(data || []), ...response.body.CreditCardTransactionList]);
      }
    } catch (e) {
      if (e?.errorCode === 'E430063') {
        if (data === null) {
          setData([]);
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  const onLoadMore = async () => {
    return new Promise(async (resolve) => {
      const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;
      if (pageNumber * recordPerPage >= numberOfRecords) {
        resolve();
      } else {
        const newPageNumber = pageNumber + 1;
        await callAPI(newPageNumber);
        pageDetails.current = {
          ...pageDetails.current,
          pageNumber: newPageNumber,
        };
        resolve();
      }
    });
  };

  const onRefresh = async () => {
    return new Promise(async (resolve) => {
      //get list and start from page 0
      console.log('reduxState.CardsFlow');
      console.log(reduxState);
      await callAPI(1);
      pageDetails.current = {...pageDetails.current, pageNumber: 1};
      resolve();
    });
  };
  const navigateToDetails = (showData) => {
    // dispatch(SetComingSoon(true));
    // return;
    //  props.modalRef.current.returnToInitial();
    navigation.push(PrivateRoutes.CARDS.TRANSACTION_DETAILS, {
      txnId: showData.itemId,
      cardDetails: props.cardDetails,
      cardId: props.cardId,
      data: showData,
    });
  };
  const onTabChanged = React.useCallback(
    async (selectedIndex) => {
      if (selectedIndex !== selectedTabIndex) {
        setSelectedTabIndex(selectedIndex);
        switch (selectedIndex) {
          case 0:
            //all transaction
            searchValues.current = {};
            await callAPI(0);
            break;
          case 1:
            searchValues.current = {};
            searchValues.current.sign =
              API.CONSTANTS.CREDIT_TRANSACTIONS_SIGNS.CREDIT;
            await callAPI(0);
            break;
          case 2:
            searchValues.current = {};
            searchValues.current.sign =
              API.CONSTANTS.CREDIT_TRANSACTIONS_SIGNS.DEBIT;
            await callAPI(0);
            break;
          default:
            searchValues.current = {};
            await callAPI(0);
        }
      }
    },
    [selectedTabIndex],
  );

  const onSearch = React.useCallback(
    async (values: SearchValuesType) => {
      let dateFrom, dateTo;
      switch (values.selectedDateType) {
        case 'today':
          dateFrom = moment();
          dateTo = moment();
          break;
        case 'yesterday':
          dateFrom = moment().subtract(1, 'days');
          dateTo = moment().subtract(1, 'days');
          break;
        case 'last7Dasy':
          dateFrom = moment().subtract(7, 'days');
          dateTo = moment();
          break;
        case 'dateRange':
          dateFrom = values.dateFrom;
          dateTo = values.dateTo;
          break;
      }

      searchValues.current.selectedDateType = values.selectedDateType;
      searchValues.current.dateTo = dateTo;
      searchValues.current.dateFrom = dateFrom;
      searchValues.current.txnType = values.type;
      await callAPI(0);
    },
    [searchValues.current],
  );
  const itemRender = (x) => {
    const showData = {
      ItemId: x.item.CreditTransactionDetails.ItemId,
      logoType: 'text',
      icon: {
        icon: 'null',
        bg: Util.Functions.GetNameBgColor(
          x.item.CreditTransactionDetails.CardAcceptorLocation + ' ',
        ),
        color: AppStyles.base_color_10,
      },
      type: Util.Functions.CreditCardTransactionType(
        x.item.CreditTransactionDetails.ItemCategory.CategoryCode,
      ),
      subTitle: x.item.CreditTransactionDetails.Description,
      dateTime: new Date(
        x.item.CreditTransactionDetails.TransactionDate,
      ).toDateString(),
      title: x.item.AdditionalTransactionDetails.CardAcceptorName,
      amount: Util.Functions.MoneyFormat(
        x.item.CreditTransactionDetails.TransactionAmount.Amount,
      ),
      amountNotEdited: x.item.CreditTransactionDetails.TransactionAmount.Amount,
      currency:
        x.item.CreditTransactionDetails.TransactionAmount.Currency.AlphaCode,
      refCode: x.item.CreditTransactionDetails.ReferenceCode,
      cardNum: x.item.CreditTransactionDetails.ResponseCardIdentifier.MaskedPan,
      cardDetails: props.cardDetails,
      accountNumber: x.item.CreditTransactionDetails.AccountNumber,
      vPan: x.item.CreditTransactionDetails.ResponseCardIdentifier.VPan,
      tLogID: x.item.CreditTransactionDetails.TlogId,
    };

    return (
      <ListView_FlatListItemTransactional
        key={`${showData.ItemId}_${x.index}`}
        id={showData.ItemId}
        iconType={showData.logoType}
        leftIcon={showData.icon?.icon}
        iconSettings={{
          bg: showData.icon?.bg,
          iconColor: showData.icon?.color,
        }}
        onPress={() => navigateToDetails(showData)}
        transactionType={showData.type}
        secRow={{
          leftValue: showData.subTitle,
          rightValue: showData.dateTime,
        }}
        firstRow={{
          leftValue: showData.title,
          rightValue: {
            val: showData.amount,
            currency: showData.currency,
          },
        }}
      />
    );
  };
  // const transactionTypesFilter = [
  //   {
  //     label: 'All',
  //     value: Util.Constants.CREDIT_CARD_TRANSACTION_CODES.ALL,
  //   },
  //   {
  //     label: 'ATM',
  //     value: Util.Constants.CREDIT_CARD_TRANSACTION_CODES.ATM,
  //   },
  //   {
  //     label: 'E-Comm',
  //     value: Util.Constants.CREDIT_CARD_TRANSACTION_CODES.ECOM,
  //   },
  //   {
  //     label: 'POS',
  //     value: Util.Constants.CREDIT_CARD_TRANSACTION_CODES.POS,
  //   },
  // ];
  const onSelect = (code: string) => {
    // let list = selectedTransactionTypes;
    // let listCode;
    // let indexOfSelection = selectedTransactionTypes?.indexOf(code);
    // if (indexOfSelection > -1) {
    //   list.slice(indexOfSelection, 1);
    // } else {
    //   //list.push(code);
    // }
    // list.map((elm) => {
    //   if (elm !== 'ALL') {
    //     switch (elm) {
    //       case 'ATM':
    //         return (listCode = listCode.concat(
    //           Util.Constants.CREDIT_CARD_TRANSACTION_CODES.ATM,
    //         ));
    //       case 'E-Comm':
    //         return (listCode = listCode.concat(
    //           Util.Constants.CREDIT_CARD_TRANSACTION_CODES.ECOM,
    //         ));
    //       case 'POS':
    //         return (listCode = listCode.concat(
    //           Util.Constants.CREDIT_CARD_TRANSACTION_CODES.POS,
    //         ));
    //     }
    //   } else {
    //     listCode = Util.Constants.CREDIT_CARD_TRANSACTION_CODES.ALL;
    //   }
    //   console.log('____________________listCode');
    //   console.log(listCode);
    //   setSelectedTransactionTypes(listCode);
    // });
    // callAPI(1);
  };

  const HeaderRender = () => {
    return (
      <Card style={style.mainContainer}>
        <View style={style.tabTitleContainer}>
          <Text
            size={5}
            weight={'bold'}
            style={{color: AppStyles.base_color_4}}>
            Transactions
          </Text>
          <Button_Icon
            icon={'Filter'}
            color={AppStyles.primary_color_3}
            size={20}
            onPress={setShowFilter.bind(this, true)}
          />
        </View>
        <Tabs
          type={1}
          items={[
            t('transactions.all'),
            t('transactions.income'),
            t('transactions.expense'),
          ]}
          onPress={onTabChanged}
          activeTab={selectedTabIndex}
          color={AppStyles.primary_color_3}
          style={style.tabsStyle}
        />
        {/*<View style={{flexDirection: 'row'}}>*/}
        {/*  <Text>ECOMM</Text>*/}
        {/*  <Text>POS</Text>*/}
        {/*  <Text>ATMTransaction</Text>*/}
        {/*</View>*/}
      </Card>
    );
  };

  return (
    <View>
      {/*<Card style={style.mainContainer}>*/}
      {/*    <View style={style.tabTitleContainer}>*/}
      {/*        <Text size={5} weight={'bold'} style={{color: AppStyles.base_color_4}}>*/}
      {/*            Transactions*/}
      {/*        </Text>*/}
      {/*        <Button_Icon icon={'Filter'} color={AppStyles.primary_color_3} size={20}*/}
      {/*                     onPress={setShowFilter.bind(this, true)}/>*/}
      {/*    </View>*/}
      {/*    <Tabs type={1} items={[t('transactions.all'), t('transactions.income'), t('transactions.expense')]}*/}
      {/*          onPress={onTabChanged}*/}
      {/*          activeTab={selectedTabIndex}*/}
      {/*          color={AppStyles.primary_color_3} style={style.tabsStyle}/>*/}
      {/*</Card>*/}
      {
        /*show the list*/
        data === null ? (
          <ActivityIndicator />
        ) : (
          <ListView
            renderHeader={HeaderRender}
            data={data}
            isSectionList={false}
            onLoadMore={onLoadMore}
            renderComponent={itemRender}
            onRefresh={onRefresh}
          />
        )
      }
      {showFilter && (
        <TransactionSearch
          initialValues={{
            sign: searchValues.current.sign,
            selectedDateType: searchValues.current.selectedDateType,
            dateFrom: searchValues.current.dateFrom,
            dateTo: searchValues.current.dateTo,
            type: searchValues.current.type,
          }}
          creditCardSearch={true}
          onClose={() => {
            setShowFilter(false);
          }}
          onSearch={onSearch}
          cardList={props.cardDetails}
        />
      )}
    </View>
  );
};
