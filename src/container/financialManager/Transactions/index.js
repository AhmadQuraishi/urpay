//@flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import style from './style';
import SectionHeader from '../components/SectionHeader';
import {PrivateRoutes} from '../../../routes/RoutesList';
import TransactionCard from '../components/TransactionCard';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import API from '../../../api';
import {SetToast} from '../../../redux/redux.actions/setToast';
import NoDataCard from '../components/NoDataCard';
import {
  UrpayCurrencies,
  UrpayPaspID,
  checkAndReturnValues,
  getTransactionData,
} from '../Functions';
import EmptyListComponent from '../components/EmptyListComponent';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const Transactions = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState(null);
  const [error, setError] = React.useState(false);
  const pageDetails = React.useRef({
    offSet: 1,
    limitPerPage: 20,
    lastNTransactions: 3,
  });

  React.useEffect(() => {
    callAPI();
  }, [props?.refresh]);

  const callAPI = async () => {
    setLoading(true);
    setError(false);
    try {
      const response =
        await API.API_Calls.FinancialManager.getAgreegatedTransationsList({
          offset: pageDetails?.current?.offSet,
          limit: pageDetails?.current?.limitPerPage,
          isLastN: true,
          lastN: pageDetails?.current?.lastNTransactions,
          currencies: checkAndReturnValues(UrpayCurrencies),
          paspIds: checkAndReturnValues(UrpayPaspID),
          urpayAccountIds: undefined,
        });
      if (response.withError === true) {
        setLoading(false);
        setData(null);
        setError(true);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setLoading(false);
        setData(response?.transactions);
      }
    } catch (e) {
      setData(null);
      setLoading(false);
      setError(true);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onButtonPress = () => {
    navigation.navigate(
      PrivateRoutes.FINANCIAL_MANAGER.TRANSACTIONS.TRANSACTIONS_LISTING
    );
  };

  return (
    <View
      {...getTestId('View.95f8308c-6d93-452b-8d96-c2632dc72df5')}
      style={styles.container}>
      <SectionHeader
        {...getTestId('SectionHeader.e79490ee-1ef5-4969-935e-e538e2c202cd')}
        titleProps={{
          label: t('FManager.Dashboard.Section5'),
          color: AppStylesV2.content_heading,
          size: '20',
          style: {
            fontWeight: '510',
          },
        }}
        buttonProps={{
          label: t('ViewAll.Button'),
          type: 'secondary',
          size: 'small',
          style: {
            height: 34,
            width: 80,
          },
          action: onButtonPress,
        }}
        containerStyle={styles.headerContainer}
      />
      {loading ? (
        <View {...getTestId('View.e6600327-a868-4eed-9e62-464a1f7ba790')}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.bb950f62-e3fa-481e-96ed-bd967d68f1d5'
            )}
            size={'large'}
          />
        </View>
      ) : !loading && error ? (
        <NoDataCard
          {...getTestId('NoDataCard.634c5516-a484-45c1-89ec-c53627ea9cae')}
          onPress={callAPI}
        />
      ) : !error && !loading && (!data || data?.length <= 0) ? (
        <EmptyListComponent
          {...getTestId(
            'EmptyListComponent.cd5e5bab-ddd0-490c-b2b0-1ea3fa7d5c13'
          )}
          style={styles.emptyContainer}
          icon={{
            name: 'NotFound',
            width: 52,
            height: 52,
            style: {alignSelf: 'stretch', marginBottom: 0},
          }}
          withShadow={true}
          title={t('FManager.NoResult.Title')}
          subTitle={t('FManager.NoResult.Description')}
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
      ) : (
        <View {...getTestId('View.ba6eaa9c-b880-46ee-bb98-9c253afd1f42')}>
          {/* last 3 transactions here */}
          {data &&
            data?.length &&
            data?.map((transaction, index) => {
              const isLastCard = index + 1 === data?.length;
              const transactionsData = getTransactionData(transaction, t);
              return (
                <TransactionCard
                  {...getTestId(
                    'TransactionCard.d9e313e0-8796-44c6-b3d8-f0c972c1aacc'
                  )}
                  disable={true}
                  data={transactionsData}
                  key={index?.toString()}
                  casrdStyle={isLastCard && styles.lastCardContainer}
                />
              );
            })}
        </View>
      )}
    </View>
  );
};

export default Transactions;
