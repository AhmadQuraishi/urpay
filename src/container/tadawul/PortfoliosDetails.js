// @flow
import getTestId from 'urpay/utils/getTestId';
import React, {useMemo, useState} from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import {SquircleView} from 'react-native-figma-squircle';

import {AppHeader} from '../../components/AppHeaderV2';
import Icon from '../../components/IconsV2';
import Text from '../../components/TextV2';
import {Loader} from '../../components/Loader';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const STATIC_DATA = {
  totalValue: '104.33',
  totalCash: '54.52',
  listOfStocks: [
    {
      stockName: 'National Industrialization Co.',
      stockSymbol: '2060',
      numberofshares: '45000',
      stocklastprice: '120',
      marketValue: '4272000.00',
      profitLoss: '3274143.14',
      averageCost: '997856.86',
    },
    {
      stockName: 'Industrialization Co.',
      stockSymbol: '2060',
      numberofshares: '45000',
      stocklastprice: '120',
      marketValue: '4272000.00',
      profitLoss: '-3274143.14',
      averageCost: '997856.86',
    },
  ],
};

const PortfoliosDetails = (props: any): any => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {portfolioNumber, customerCode} = useRoute().params;
  const [isLoading, setLoading] = useState(true);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [data, setData] = useState();
  const dispatch = useDispatch();

  React.useEffect(() => {
    // dispatch(SetIsTabsShowing(false));
    getPortfolioDetails();
    return () => {
      // dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const getPortfolioDetails = async () => {
    try {
      const resp = await API.API_Calls.Tadawul.getPortfolioDetails(
        portfolioNumber,
        customerCode
      );

      if (resp.withError) {
        showError(resp.errorCode);
      } else {
        setData(resp.body);
      }
    } catch (e) {
      const errorCode = e?.header?.status || e?.errorCode;
      showError(errorCode);
    }
    setLoading(false);
  };

  const showError = (errorCode = '') => {
    dispatch(SetToast(API.getErrorMessage(errorCode), 'danger'));
  };

  if (isLoading) {
    return (
      <Loader
        {...getTestId('Loader.e403be02-52c5-4022-af99-02548c70b630')}
        visible={true}
      />
    );
  }

  return (
    <View
      {...getTestId('View.31105547-a0c1-4c54-b63a-22a3757ab531')}
      style={[styles.container, styles.flex1]}>
      <SquircleView
        {...getTestId('SquircleView.caf0743b-22f8-49ce-a7cc-9bcc788974eb')}
        style={styles.headerContainer}
        squircleParams={{
          cornerSmoothing: 1,
          cornerRadius: 20,
          fillColor: 'transparent',
        }}>
        <AppHeader
          headerText={`${t('Tadawul.Dashboard.Header')} ${portfolioNumber}`}
          leftIcon={{
            icon: 'ArrowLeft',
            fill: AppStylesV2.content_inverted,
            action: () => navigation.goBack(),
          }}
        />
        <View
          {...getTestId('View.8834f28f-2528-4432-a2e9-a3401d389bdb')}
          style={styles.subHeaderContainer}>
          <HeaderCard
            {...getTestId('HeaderCard.243d64d9-e66f-4840-946e-3c7a3e402a90')}
            label={t('Tadawul.Dashboard.Title')}
            value={data?.totalValue || ''}
          />
          <View
            {...getTestId('View.be215c93-3e94-40a1-bfaa-648321e0e305')}
            style={{width: 8}}
          />
          <HeaderCard
            {...getTestId('HeaderCard.18cdb473-5fa9-44bb-ad4a-a9a45e9c30f7')}
            label={t('Tadawul.Dashboard.Lable2')}
            value={data?.totalCash || ''}
          />
        </View>
      </SquircleView>
      <View
        {...getTestId('View.8959b0f8-632a-4d68-8410-0e75902aa519')}
        style={styles.flex1}>
        <View
          {...getTestId('View.9c49d5e4-9021-4aa6-aa5c-7403c3edc1d8')}
          style={styles.sectionTitle}>
          <Text
            {...getTestId('Text.9ee08f4b-3cb8-4aab-83f5-19bfe878e50e')}
            size={'24'}
            weight="regular">
            {t('Tadawul.Dashboard.Section')}
          </Text>
        </View>
        <ScrollView
          {...getTestId('ScrollView.c56d1498-e5df-4d7e-bdf8-7710cfa4eb2c')}>
          <View
            {...getTestId('View.a18cf9f8-6d6b-4a86-803a-185a1fccfe6b')}
            style={styles.listContainer}>
            {data?.listOfStocks
              ? data?.listOfStocks.map((item) => {
                  return (
                    <StockCard
                      {...getTestId(
                        'StockCard.34b4f568-ca70-4fa9-a120-e887a8aa75be'
                      )}
                      key={item.stockName}
                      item={item}
                    />
                  );
                })
              : null}
          </View>
          <View
            {...getTestId('View.fdb1f488-9c7c-4972-a330-850c374e4fde')}
            style={styles.bottomHintContainer}>
            <Icon
              {...getTestId('Icon.4db3bb57-bdc2-490a-b2cf-b0865016d9cd')}
              name={'CircleInfo'}
              width={20}
              height={20}
              fill={AppStylesV2.primary}
            />
            <Text
              {...getTestId('Text.6ef62f6d-fec1-46c1-8f96-452a0fb1d069')}
              size={'14'}
              style={{
                paddingStart: 4,
                paddingEnd: 16,
              }}
              color={AppStylesV2.primary}
              weight="regular">
              {t('Tadawul.Dashboard.Hint')}
            </Text>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

type StockCardProps = {
  item: {
    stockName: string,
    stockSymbol: string,
    numberofshares: string,
    stocklastprice: string,
    marketValue: string,
    profitLoss: string,
    averageCost: string,
  },
};

const StockCard = ({item}: StockCardProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const [isFull, setFull] = useState(false);
  const {t} = useTranslation();

  const toggleFullView = () => {
    setFull((c) => !c);
  };

  return (
    <View
      {...getTestId('View.138b52ff-91da-4f79-80cd-03adf4b63059')}
      style={[styles.cardContainer, !isFull && {paddingBottom: 0}]}>
      <View
        {...getTestId('View.0af5544b-3d85-4291-9e49-60a9929aba7b')}
        style={styles.cardHeaderContainer}>
        <View
          {...getTestId('View.c7a782d1-0e2b-49a2-bb7b-e1744175a6e5')}
          style={{
            paddingBottom: 16,
            alignItems: 'flex-start',
          }}>
          <Text
            {...getTestId('Text.5cf7b5a1-00b1-4c9c-9a7b-e27685088756')}
            size="10"
            color={AppStylesV2.content_paragraph}>
            {t('Tadawul.Dashboard.Label10')}
            {item.stockSymbol}
          </Text>
          <Text
            {...getTestId('Text.9eca5ca4-a74f-4272-b04d-8ef0cf6c1b18')}
            style={styles.stockName}
            size="14"
            color={AppStylesV2.content_heading}>
            {item.stockName}
          </Text>
          <StockStatus
            {...getTestId('StockStatus.868cfd72-9476-4c0d-b620-99a8b7ab459c')}
            profitLoss={item.profitLoss}
          />
        </View>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.560c47b3-434a-4a56-9910-f2ad7eea6775'
          )}
          onPress={toggleFullView}>
          <Icon
            {...getTestId('Icon.98e10125-d82f-4303-a1a0-da3d4f0e286e')}
            name={isFull ? 'UpArrow' : 'DownArrow'}
            width={22}
            height={22}
            fill={
              isFull
                ? AppStylesV2.secondary_yellow
                : AppStylesV2.content_paragraph
            }
          />
        </TouchableOpacity>
      </View>
      {isFull ? (
        <View {...getTestId('View.5b6947e3-6348-40dc-8cf2-8f738331d297')}>
          <View
            {...getTestId('View.2ead3f02-7221-44a3-a552-66bcabde4453')}
            style={styles.boarder}
          />
          <InfoRow
            {...getTestId('InfoRow.59951df7-45a3-4a26-b5da-707d28424bd3')}
            label={t('Tadawul.Dashboard.Label4')}
            isCurrency={false}
            value={item.numberofshares}
          />
          <InfoRow
            {...getTestId('InfoRow.f9ce6acb-124b-4bba-b59c-ccdf034b31b5')}
            label={t('Tadawul.Dashboard.Label5')}
            value={item.stocklastprice}
          />
          <InfoRow
            {...getTestId('InfoRow.7725b2a0-c922-47ca-85eb-ff76a300f122')}
            label={t('Tadawul.Dashboard.Label6')}
            value={item.marketValue}
          />
          <InfoRow
            {...getTestId('InfoRow.7df4c6c3-c96c-4cd7-b6cd-4377df8b7816')}
            label={t('Tadawul.Dashboard.Label7')}
            value={item.averageCost}
          />
          {/* <InfoRow label={t('Tadawul.Dashboard.Label8')} value={item.averageCost} /> */}
          <InfoRow
            {...getTestId('InfoRow.18147158-f04e-4196-80ea-92b198df43da')}
            label={t('Tadawul.Dashboard.Label11')}
            isCurrency={false}
            value={`(${item.profitLoss})`}
            color={
              Number(item.profitLoss) > 0
                ? AppStylesV2.new_color_51
                : AppStylesV2.new_color_13
            }
          />
        </View>
      ) : null}
    </View>
  );
};

type StockStatusProps = {
  profitLoss: string,
};

const StockStatus = ({profitLoss}: StockStatusProps) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {backgroundColor, color, icon} = useMemo(() => {
    const isPositive = Number(profitLoss) > 0;
    return {
      backgroundColor: isPositive
        ? AppStylesV2.background_light_positive
        : AppStylesV2.background_light_negative,
      color: isPositive
        ? AppStylesV2.content_positive
        : AppStylesV2.content_negative,
      icon: isPositive ? 'TrendUp' : 'TrendDown',
    };
  }, []);

  return (
    <View
      {...getTestId('View.1f13a214-7d0b-45f2-970b-732f6adb1fba')}
      style={[
        styles.stockStatusContainer,
        {
          backgroundColor: backgroundColor,
        },
      ]}>
      <Icon
        {...getTestId('Icon.47dbcced-18cd-4ec7-88c8-205af00566ec')}
        name={icon}
        width={15}
        height={15}
        fill={color}
      />
      <Text
        {...getTestId('Text.153c8e53-c9ff-4331-85bf-6a7b306c92b1')}
        style={{
          paddingStart: 3,
        }}
        size="12"
        color={color}>
        {t('Tadawul.Dashboard.Status')}
        {`(${profitLoss} SAR)`}
      </Text>
    </View>
  );
};

type InfoRowProps = {
  value: string | number,
  label: string,
  isCurrency?: boolean,
  color?: string,
};

const InfoRow = ({label, value, isCurrency = true, color}: InfoRowProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <View
      {...getTestId('View.3ca1b001-1237-4228-ba49-ed66740dd242')}
      style={styles.rowContainer}>
      <Text
        {...getTestId('Text.18b89d20-0540-4fdb-bc99-fb09a634d2ad')}
        size="12"
        color={AppStylesV2.content_paragraph}>
        {label}
      </Text>
      <Text
        {...getTestId('Text.c161d081-7761-4fc6-bf04-91b67838e995')}
        size="12"
        color={color || AppStylesV2.content_body}
        weight="bold">
        {value}
        {isCurrency ? ' SAR' : ''}
      </Text>
    </View>
  );
};

type HeaderCardProps = {
  label: string,
  value: string,
};

const HeaderCard = ({label, value}: HeaderCardProps) => {
  const {AppStylesV2} = useTheme();

  return (
    <View
      {...getTestId('View.0d2b3ac9-0b18-43e7-8fc6-2d2c82c04e25')}
      style={{
        flex: 1,
        borderRadius: 20,
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: AppStylesV2.background_light_10,
      }}>
      <View {...getTestId('View.10e3e6c6-9039-4692-a110-a67238ebfd3a')}>
        <Text
          {...getTestId('Text.2c505e17-590b-41b2-990c-b6e97151d187')}
          size="12"
          color={AppStylesV2.content_paragraph}>
          {label}
        </Text>
      </View>
      <View {...getTestId('View.d1bb16e5-1c5b-4398-845c-93542833af42')}>
        <Text
          {...getTestId('Text.19a8165e-9e5a-43eb-b02e-c5309c5355aa')}
          size="30"
          color={AppStylesV2.content_inverted}
          weight="bold">
          {value ? Number(value) : value}
          <Text
            {...getTestId('Text.e0208a0e-e813-46af-943a-9f40dc52368f')}
            size="20"
            color={AppStylesV2.content_inverted}
            weight="bold">
            {' SAR'}
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default PortfoliosDetails;

const style = (AppStylesV2) =>
  StyleSheet.create({
    bottomHintContainer: {
      backgroundColor: AppStylesV2.background_light,
      marginTop: 8,
      marginBottom: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 16,
      padding: 16,
      borderRadius: 16,
    },
    stockStatusContainer: {
      padding: 6,
      borderRadius: 16,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    headerContainer: {
      // height: 240,
      backgroundColor: AppStylesV2.primary,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
    },
    subHeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      marginTop: 36,
      marginBottom: 16,
    },

    container: {
      backgroundColor: AppStylesV2.background_default,
      paddingTop: StatusBar.currentHeight,
    },
    flex1: {
      flex: 1,
    },
    sectionTitle: {
      paddingStart: 16,
      paddingTop: 24,
    },
    cardContainer: {
      paddingHorizontal: 16,
      paddingTop: 8,
      paddingBottom: 24,
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_light,
      marginBottom: 8,
    },
    cardHeaderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    listContainer: {
      paddingHorizontal: 16,
      paddingTop: 24,
    },
    boarder: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
      opacity: 0.1,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 16,
    },
    stockName: {
      paddingVertical: 8,
    },
  });
