// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, StyleSheet} from 'react-native';
import {AppHeader} from '../../components/AppHeaderV2';
import API from '../../api';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {ListView} from '../../components/ListView';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import Text from '../../components/TextV2';
import PageContainer from '../../components/PageContainer';
import {useNavigation} from '@react-navigation/core';
import {SummeryPageWrapper} from '../../components/summaryWrapper';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {AmountCurrency} from 'src/components/AmountCurrency';

type DataType = {
  label: string,
  amount: number,
};

export const AllCashback = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const userWallets = useSelector(getUserWallets);

  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();

  const [data, setData] = React.useState<DataType[]>([]);
  const [totalData, setTotalData] = React.useState('000.0000');

  /*used as a flag to know when the user navigate to details. fix multiple click at the same transaction*/

  const callAPI = React.useCallback(async () => {
    try {
      const response = await API.API_Calls.Transfers.walletCashbackMonthly({
        walletId: userWallets?.[0].id,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dataOrganize(response.body.monthlyCashback);
        setTotalData(response.body.totalCashbackAmount);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  }, [userWallets?.[0].id, dispatch]);

  React.useEffect(() => {
    callAPI();
  }, []);

  const goBack = React.useCallback(() => {
    navigation.goBack();
  }, []);

  const dataOrganize = (monthly: Record<string, any>) => {
    // const monthly =
    //     {
    //   '2022': {
    //     NOV: 10.02,
    //     DEC: 0,
    //   },
    //   '2023': {
    //     JAN: 1,
    //     FEB: 1.2,
    //     MAR: 21.12,
    //     APR: 2.41,
    //     MAY: 1000.12,
    //     JUN: 51246,
    //     JUL: 1.12,
    //     AUG: 231.12,
    //     SEP: 57.21,
    //     OCT: 213.99,
    //   },
    // };
    const months: DataType[] = [];
    for (let key in monthly) {
      if (monthly.hasOwnProperty(key)) {
        let value = monthly[key];
        let s = monthly[key];
        let b = key;
        for (let key in s) {
          if (s.hasOwnProperty(key)) {
            value = s[key];
            months.push({
              label: t(`general.months.${key}`) + ' ' + b,
              amount: value,
            });
          }
        }
      }
    }
    const reversingData = months.reverse();
    setData(reversingData);
  };

  const leftIcon = React.useMemo(
    () => ({
      icon: 'Back',
      action: () => {
        navigation.goBack();
      },
      size: 34,
      fill: AppStylesV2.primary,
      // padding: 2,
      style:
        i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
    }),
    [navigation, i18n.language]
  );

  const keyExtractor = React.useCallback((item: DataType) => item.label, []);

  const renderItem = React.useCallback(
    ({item, index}: {item: DataType, index: number}) => (
      <View
        index={index}
        {...getTestId(`View.4b7e3066-52bb-46a5-ac14-f07f8595cac8${index}`)}
        style={[
          styles.listContainer,
          {borderBottomWidth: index === data.length - 1 ? 0 : 1},
        ]}>
        <Text
          {...getTestId('Text.6988fb18-04ed-4a26-921e-6004661f196c' + index)}
          size="14"
          weight="normal">
          {item.label}
        </Text>

        <View style={styles.currencyContainer}>
          <Text
            {...getTestId('Text.a0102ac4-2564-4266-982f-70f64a31ddf0' + index)}
            size="16"
            color={AppStylesV2.content_positive}
            weight="normal">
            {`+ `}
          </Text>
          <AmountCurrency
            amount={item.amount}
            currency={t('dashboard.currencies.sar')}
            amountSize={'16'}
            amountColor={AppStylesV2.content_positive}
            currencyColor={AppStylesV2.content_positive}
          />
        </View>
      </View>
    ),
    [data.length]
  );

  const listHeader = () => (
    <Text {...getTestId('Text.7003e306-e3aa-4a36-9c23-c18298a7178c')} size="24">
      {t('Account.Cashback.Section')}
    </Text>
  );

  return (
    <PageContainer
      {...getTestId('PageContainer.42b73d4f-ac7c-4991-b858-a3cfbe5f9e6f')}
      withPadding={false}
      withScroll={false}
      withBottomPadding={false}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.ee076e61-142a-413b-81b4-33bc887f38c8'
        )}>
        <View {...getTestId('View.3182990b-21df-4c34-a028-fcdabfc71919')}>
          <AppHeader
            type="ACTION"
            leftIcon={leftIcon}
            headerText={t('Account.Cashback.Header')}
          />
          <Text
            {...getTestId('Text.bd7eff2a-8104-43b2-8606-f085d4593d9e')}
            size="10"
            color={AppStylesV2.content_inverted}
            align="center"
            style={{marginTop: 8}}>
            {t('Account.Cashback.Title')}
          </Text>
          <View
            {...getTestId('View.1f084060-e644-4671-97a0-eab17dc36727')}
            style={{
              alignItems: 'baseline',
              justifyContent: 'center',
              flexDirection: 'row',
              marginTop: 16,
            }}>
            <Text
              {...getTestId('Text.9eaf1112-dbe4-4da3-96df-39a4262d6c53')}
              size="42"
              color={AppStylesV2.content_inverted}
              align="center"
              weight="bold">
              {Util.Functions.MoneyFormat(totalData)}
            </Text>
            <Text
              {...getTestId('Text.9347064e-8fbc-4f83-90f5-c872e44e8abc')}
              size="24"
              color={AppStylesV2.content_inverted}
              align="center"
              weight="bold"
              style={{marginHorizontal: 4}}>
              {t('dashboard.currencies.sar')}
            </Text>
          </View>
        </View>

        <React.Fragment>
          <Text
            {...getTestId('Text.9b8f24c2-3e5f-45d7-95b9-1334fd8ef6ec')}
            size="24"
            style={styles.listHeaderText}>
            {t('Account.Cashback.Section')}
          </Text>
          <ListView
            {...getTestId('ListView.69122f1b-efe5-4250-8f2e-dff869ceb6ee')}
            onLoadMore={() => Promise.resolve()}
            onRefresh={callAPI}
            listStyle={styles.listStyle}
            renderComponent={renderItem}
            data={data}
            keyExtractor={keyExtractor}
          />
        </React.Fragment>
      </SummeryPageWrapper>

      {/*<Loader visible={isLoaderShowing} />*/}
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    listHeaderText: {margin: 15, marginTop: 32},
    listStyle: {
      backgroundColor: AppStylesV2.background_light,
      flexGrow: 0,
      margin: 15,
      borderRadius: 16,
    },
    listContainer: {
      borderBottomColor: AppStylesV2.border_default,
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
      paddingVertical: 15,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_inverted,
      fontWeight: '500',
      fontSize: 16,
    },
    currencyContainer: {
      flexDirection: 'row',
    },
  });
