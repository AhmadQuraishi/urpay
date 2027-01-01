import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import style from './style';
import Text from '../../../components/TextV2';
import SectionHeader from '../components/SectionHeader';
import NoDataCard from '../components/NoDataCard';
import LiabilityData from '../components/LiabilityData';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {SetToast} from '../../../redux/redux.actions/setToast';
import API from '../../../api';
import {AmountCurrency} from '../../../components/AmountCurrency';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';
import {
  UrpayCurrencies,
  UrpayPaspID,
  checkAndReturnValues,
  getCurrencyVal,
} from '../Functions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const Liabilities = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    callAPI();
  }, [props?.refresh]);

  const callAPI = async () => {
    setLoading(true);
    try {
      const response =
        await API.API_Calls.FinancialManager.getAggregatedLiabilitiesData({
          currencies: checkAndReturnValues(UrpayCurrencies),
          paspIds: checkAndReturnValues(UrpayPaspID),
          urpayAccountIds: undefined,
        });
      if (response.withError === true) {
        setLoading(false);
        setData(null);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setLoading(false);
        setData(response?.liabilities?.currencies?.[0]);
      }
    } catch (e) {
      setData(null);
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onPressBillPayments = async () => {
    await AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS
        .SADAD_BILL_PAY_THROUGH_FINANICIAL_MANAGER,
      PrivateRoutes.FINANCIAL_MANAGER.FINANCIAL_MANAGER
    );
    navigation.navigate(PrivateRoutes.SADAD.SADAD, {
      screen: PrivateRoutes.SADAD.DASHBOARD,
    });
  };

  return (
    <View
      {...getTestId('View.24febc88-cbcf-4fee-be1b-5fe25d07de66')}
      style={styles.container}>
      <SectionHeader
        {...getTestId('SectionHeader.c2c5d63b-d476-4f17-ac3c-aca3b12dbe1a')}
        titleProps={{
          label: t('FManager.Dashboard.Section3'),
          color: AppStylesV2.content_heading,
          size: '20',
          style: {
            fontWeight: '510',
          },
        }}
        containerStyle={styles.headerContainer}
      />
      {loading ? (
        <View {...getTestId('View.b7d2a893-0ac6-4209-bab7-7fab14053f9d')}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.c11fea53-501e-4c67-b6dd-abbf5e2e68e8'
            )}
            size={'large'}
          />
        </View>
      ) : !data ? (
        <NoDataCard
          {...getTestId('NoDataCard.39de0a5e-0641-4483-b455-13e261b80ca1')}
          onPress={callAPI}
        />
      ) : (
        <View
          {...getTestId('View.3a1c9dec-3ab7-4712-b2eb-aa323e295608')}
          style={styles.balanceContainer}>
          <View
            {...getTestId('View.b7031871-759f-4380-a32c-28083dc83e02')}
            style={{marginBottom: 0}}>
            <Text
              {...getTestId('Text.962ff53f-bcce-4e90-800b-f4f6213f8412')}
              size={'12'}
              color={AppStylesV2.content_paragraph}
              align={'center'}
              style={{marginBottom: 8}}>
              {t('FManager.Dashboard.Title2')}
            </Text>
            <AmountCurrency
              {...getTestId(
                'AmountCurrency.1faf0193-942f-4bf5-8d2f-f24eeffa5eac'
              )}
              currency={getCurrencyVal(data?.currency, t)}
              amount={data?.totalLiabilitiesAmount}
              amountColor={AppStylesV2.content_heading}
              currencyColor={AppStylesV2.content_heading}
              currencyStyle={{marginBottom: 4, fontWeight: '590'}}
              amountStyleStyle={{fontWeight: 'normal'}}
              style={{marginBottom: 24}}
              amountSize={42}
              currencySize={24}
            />
          </View>
          <LiabilityData
            {...getTestId('LiabilityData.5b794a43-be96-4753-8692-6a44d3c8db2e')}
            data={{
              title: t('FManager.Liabilities.Label2'),
              amount: data?.dueBillsAmount?.toString(),
              icon: 'SadadBills',
              currency: data?.currency,
            }}
            containerStyle={{paddingBottom: 0}}
            customStyle={{backGroundColor: AppStylesV2.background_positive}}
            onPress={onPressBillPayments}
          />
        </View>
      )}
    </View>
  );
};

export default Liabilities;
