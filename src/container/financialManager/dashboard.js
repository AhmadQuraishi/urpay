import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import AsyncStorage from '@react-native-async-storage/async-storage';
import style from './style';
import Text from '../../components/TextV2';
import {AppHeader} from '../../components/AppHeaderV2';
import PageContainer from '../../components/PageContainer';
import Balances from './Balances';
import Liabilities from './Liabilities';
import Analytics from './Analytics';
import Transactions from './Transactions';
import {Util} from 'urpay/utils';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const FinancialManagerDashboard = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const routerParams = useRoute();
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    clearAsyncState();
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const clearAsyncState = async () => {
    await AsyncStorage.removeItem(
      Util.Constants.ASYNC_STORAGE_KEYS
        .SADAD_BILL_PAY_THROUGH_FINANICIAL_MANAGER
    );
  };

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <View
      {...getTestId('View.c38eab97-b04e-4db3-b1d1-6b4b4acc9b0d')}
      style={styles.container}>
      <AppHeader
        headerText={t('FManager.Dashboard.Header')}
        headercolor={AppStylesV2.content_heading}
        bgColor={'transparent'}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.primary,
          action: goBack,
        }}
        statusBarStyle={'dark-content'}
      />
      <PageContainer
        {...getTestId('PageContainer.063bea4b-6ecf-4bec-93b6-5d478bd58860')}
        bgColor={AppStylesV2.background_default}
        withPadding={true}
        withScroll={true}>
        <View
          {...getTestId('View.1403862c-3114-4677-bfaf-e47e89ff5f03')}
          style={styles.sectionHeaderContainer}>
          <Text
            {...getTestId('Text.b7e1d2ab-4fa5-4d06-9457-27492fc911cf')}
            size={'24'}
            color={AppStylesV2.content_heading}>
            {t('FManager.Dashboard.Section1')}
          </Text>
        </View>
        <Balances
          {...getTestId('Balances.a7aa9ca1-ac50-4234-8583-bbace2d06fa6')}
          refresh={routerParams?.params?.refresh}
        />
        <Liabilities
          {...getTestId('Liabilities.34e1b6b0-98d1-41e6-bce5-0fdeaad549a8')}
          refresh={routerParams?.params?.refresh}
        />
        <Analytics
          {...getTestId('Analytics.e5aa93a4-18bc-4ee4-a627-d30306192fc9')}
          refresh={routerParams?.params?.refresh}
        />
        <Transactions
          {...getTestId('Transactions.681f4bd7-57d0-4f5d-a588-1eb398aac992')}
          refresh={routerParams?.params?.refresh}
        />
      </PageContainer>
    </View>
  );
};

export default FinancialManagerDashboard;
