import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {FlatList, View, TouchableOpacity} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {transactionListingStyles as style} from './style';
import Text from '../../../components/TextV2';
import PageContainer from '../../../components/PageContainer';
import {Util} from '../../../util';
import {AppHeader} from '../../../components/AppHeaderV2';
// import {SearchInputV2} from '../../../components/SearchInputV2';
import {ListView} from '../../../components/ListView';
import EmptyListComponent from '../components/EmptyListComponent';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import TransactionCard from '../components/TransactionCard';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {SetToast} from '../../../redux/redux.actions/setToast';
import API from '../../../api';
import {
  UrpayCurrencies,
  UrpayPaspID,
  checkAndReturnValues,
  getTransactionData,
} from '../Functions';
import moment from 'moment';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const TransactionsListing = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [transactionsLookupData, setTransactionsLookupData] =
    React.useState(null);
  const [transactionTypes, setTransactionTypes] = useState([]);
  const [filtersAdded, setFiltersStatus] = React.useState(false);
  const pageDetails = React.useRef({
    offSet: 1,
    limitPerPage: 20,
    numberOfRecords: null,
  });

  const filterValues = React.useRef({
    sort: null,
    dateFrom: null,
    dateTo: null,
    paspName: null,
  });

  React.useEffect(() => {
    if (props?.route?.params?.filterParams) {
      if (props?.route?.params?.filterParams) {
        setFiltersStatus(true);
      }
      filterValues.current = {...props?.route?.params?.filterParams};
      setData([]);
      callAPI({
        isFirst: true,
      });
    }
  }, [props?.route?.params]);

  React.useEffect(() => {
    getlookupsData();
  }, []);

  React.useEffect(() => {
    callAPI({
      isFirst: true,
    });
  }, [transactionTypes?.toString()]);

  // fetching quick filters
  const getlookupsData = async () => {
    try {
      const response =
        await API.API_Calls.FinancialManager.getTransationsLookupList({
          lookupGroupType: 'OB_TRANSACTION_TYPE',
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        handleLookupsData(response?.lookupItems);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const handleLookupsData = (lookUpsData) => {
    let lookupsData = [];
    const keys = lookUpsData && Object.keys(lookUpsData);
    if (keys && keys?.length > 0) {
      lookupsData = keys?.map((lookup) => {
        return {
          key: lookup,
          value: lookUpsData[lookup],
        };
      });

      lookupsData.unshift({
        key: 'Transactions.Tab1',
        value: t('transactions.all'),
      });
    }
    setTransactionsLookupData(lookupsData);
  };

  const getRefinedDate = (date) => {
    if (date) {
      return `${moment(date).locale('en').format('YYYY-MM-DD')}T00:00:00.000Z`;
    }
    return undefined;
  };

  // fetching transactions
  const callAPI = async (prop) => {
    setLoading(true);
    const sortType = filterValues?.current?.sort
      ? [filterValues?.current?.sort]
      : undefined;
    try {
      const response =
        await API.API_Calls.FinancialManager.getAgreegatedTransationsList({
          offset: prop?.isFirst ? 1 : pageDetails?.current?.offSet,
          limit: pageDetails?.current?.limitPerPage,
          currencies: checkAndReturnValues(UrpayCurrencies),
          isLastN: false,
          paspIds: checkAndReturnValues(UrpayPaspID),
          urpayAccountIds: undefined,
          sortDirectionList: sortType ? sortType?.toString() : undefined,
          fromDate: getRefinedDate(filterValues?.current?.dateFrom),
          toDate: getRefinedDate(filterValues?.current?.dateTo),
          paspName: filterValues?.current?.paspName,
          sortByList: sortType ? ['AMOUNT']?.toString() : undefined,
          transactionTypes:
            transactionTypes?.length > 0
              ? transactionTypes
                  ?.filter((val) => val !== 'Transactions.Tab1')
                  .toString()
              : undefined,
        });
      if (response.withError === true) {
        setData([]);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        pageDetails.current = {
          ...pageDetails?.current,
          numberOfRecords: response?.count,
        };
        if (pageDetails?.current?.offSet === 1) {
          setData([...response?.transactions]);
        } else {
          setData([...(data || []), ...response?.transactions]);
        }
      }
    } catch (e) {
      setData([]);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const goBack = () => {
    navigation.goBack();
  };

  const onLoadMore = () => {
    return new Promise(async (resolve) => {
      const {numberOfRecords, offSet, limitPerPage} = pageDetails.current;
      if (
        !data ||
        (data && data?.length <= 0) ||
        offSet >= numberOfRecords ||
        !numberOfRecords ||
        data?.length >= numberOfRecords
      ) {
        resolve();
      } else {
        if (limitPerPage >= numberOfRecords) {
          resolve();
          return;
        }
        const newOffset = offSet + limitPerPage;
        pageDetails.current = {
          ...pageDetails.current,
          offSet: newOffset,
        };
        await callAPI();
        resolve();
      }
    });
  };

  const onRefresh = () => {
    return new Promise(async (resolve) => {
      //get list and start from page 0
      setData([]);
      pageDetails.current = {
        ...pageDetails.current,
        offSet: 1,
      };
      await callAPI({
        isFirst: true,
      });
      resolve();
    });
  };

  const handleFiltersUpdate = (filtersData) => {
    filterValues.current = {...filterValues?.current, ...filtersData};
    if (filtersData?.refetchData) {
      setFiltersStatus(false);
      callAPI({
        isFirst: true,
      });
    }
  };

  const goToTransactionsFilters = () => {
    navigation.navigate(
      PrivateRoutes.FINANCIAL_MANAGER.TRANSACTIONS.TRANSACTIONS_FILTERS,
      {
        filterValues: filterValues?.current,
        onGoBack: handleFiltersUpdate,
      }
    );
  };

  const toggleFilter = (val) => {
    if (loading) {
      return;
    }
    let updatedSelection = transactionTypes?.includes(val)
      ? transactionTypes.filter((item) => item !== val)
      : [...transactionTypes, val];
    pageDetails.current = {
      offSet: 1,
      limitPerPage: 20,
      numberOfRecords: null,
    };
    if (val === 'Transactions.Tab1') {
      updatedSelection = [];
    }
    setData([]);
    setTransactionTypes(updatedSelection);
  };

  const filterItemRender = ({item, index}) => {
    const isFilterAdded =
      transactionTypes?.length === 0 && index === 0
        ? true
        : transactionTypes?.includes(item?.key);
    return (
      <TouchableOpacity
        {...getTestId('TouchableOpacity.85231e60-8df1-41bb-9383-02fc081b06a1')}
        style={styles.filterCard(isFilterAdded)}
        activeOpacity={0.8}
        onPress={() => toggleFilter(item?.key)}>
        <Text
          {...getTestId('Text.436423d9-9bd3-42d0-8301-a36e070318dd')}
          size={'12'}
          color={
            isFilterAdded ? AppStylesV2.content_inverted : AppStylesV2.primary
          }>
          {t(item?.key)}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderStaticFiltersSection = () => {
    if (!transactionsLookupData || transactionsLookupData?.length <= 0) {
      return null;
    }
    return (
      <View
        {...getTestId('View.3741e05e-8877-431b-986e-b6bef4e8203d')}
        style={styles.filterContainer}>
        <FlatList
          {...getTestId('FlatList.520f2fe1-fa07-458d-9686-23b9e3fa243f')}
          horizontal={true}
          data={transactionsLookupData}
          showsHorizontalScrollIndicator={false}
          renderItem={filterItemRender}
          style={{marginHorizontal: -20}}
          keyExtractor={(item) => item?.id?.toString()}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingVertical: 10,
          }}
        />
      </View>
    );
  };

  const handleDetails = (transactionData) => {
    navigation.navigate(
      PrivateRoutes.FINANCIAL_MANAGER.TRANSACTIONS.TRANSACTIONS_DETAILS,
      {
        transactionDetails: transactionData,
      }
    );
  };

  const itemRender = ({item, index}) => {
    const transactionData = getTransactionData(item, t);
    return (
      <TransactionCard
        {...getTestId('TransactionCard.e73a5fde-cdf6-404b-aa62-e249c0bdddb8')}
        data={transactionData}
        key={index?.toString()}
        onPress={handleDetails}
      />
    );
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.de06cf69-cb49-4106-a69d-05188789a65f')}
      withScroll={false}
      withPadding={false}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      style={{
        height: Util.Functions.GetDeviceDimensions().height,
      }}>
      <AppHeader
        headerText={t('Transactions.Header')}
        headercolor={AppStylesV2.content_heading}
        bgColor={'transparent'}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: goBack,
        }}
        rightIcon={[
          {
            icon: 'Filter2',
            fill: 'transparent',
            iconBgColor: AppStylesV2.background_light,
            action: goToTransactionsFilters,
            showDot: filtersAdded,
          },
        ]}
        style={styles.stylestyle}
        statusBarStyle={'dark-content'}
      />
      <View
        {...getTestId('View.ca98b5bd-449e-431f-8a4d-fff2deb8f075')}
        style={styles.contentContainer}>
        {renderStaticFiltersSection()}
      </View>
      {loading && pageDetails?.current?.offSet === 1 ? (
        <View {...getTestId('View.b788e3ca-33ba-410e-9fb6-b1d1e94e3b90')}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.09dcbcf2-8381-4588-af7b-efd5a49bbd1f'
            )}
            size={'large'}
          />
        </View>
      ) : (
        <View
          {...getTestId('View.7d6ec9f6-9681-4fa4-ac20-266e8c1fc47f')}
          style={{
            flex: 1,
            alignSelf: 'center',
            width: Util.Functions.GetDeviceDimensions().width - 32,
          }}>
          <ListView
            {...getTestId('ListView.ebdd5198-b10a-4dd1-816f-ed9fbdc2f33e')}
            keyExtractor={(item) => item.toString()}
            data={data}
            isSectionList={false}
            onLoadMore={onLoadMore}
            renderComponent={itemRender}
            onRefresh={onRefresh}
            withSeparator={false}
            ListEmptyComponent={
              loading ? (
                <View
                  {...getTestId('View.0c426ce3-ccc8-4cac-a1ff-5c4f8af6d907')}
                />
              ) : (
                <EmptyListComponent
                  {...getTestId(
                    'EmptyListComponent.5d27b5e5-4e4e-4145-80f3-f86927951b0e'
                  )}
                  style={styles.emptyContainer}
                  icon={{
                    name: 'NotFound',
                    width: 120,
                    height: 120,
                    style: {alignSelf: 'stretch', marginBottom: 0},
                  }}
                  withShadow={true}
                  title={t('FManager.NoResults.Title')}
                  subTitle={t('FManager.NoResults.Description')}
                  shadowStyle={{
                    marginBottom: 24,
                  }}
                  titleProps={{
                    size: '24',
                    color: AppStylesV2.content_paragraph,
                    style: {
                      marginBottom: 8,
                    },
                  }}
                  subTitleProps={{
                    size: '14',
                    color: AppStylesV2.content_paragraph,
                    style: {
                      maxWidth: 240,
                    },
                  }}
                />
              )
            }
            bgColor={AppStylesV2.background_default}
            isNoLineSeperater={true}
            listStyle={styles.listStyle}
            listContainerStyle={styles.accountListContainer}
          />
        </View>
      )}
    </PageContainer>
  );
};

export default TransactionsListing;
