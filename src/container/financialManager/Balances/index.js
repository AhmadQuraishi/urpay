import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import style from './style';
import Text from '../../../components/TextV2';
import SectionHeader from '../components/SectionHeader';
import NoDataCard from '../components/NoDataCard';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import API from '../../../api';
import {Util} from '../../../util';
import {AmountCurrency} from '../../../components/AmountCurrency';
import {getUserWallets} from '../../../redux/redux.selectors';
import {
  UrpayCurrencies,
  UrpayPaspID,
  checkAndReturnValues,
  getCurrencyVal,
} from '../Functions/';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const Balances = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);
  const [loading, setLoading] = React.useState(true);
  const [responseData, setResponseData] = React.useState(null);
  const pageDetails = React.useRef({
    offSet: 0,
    limitPerPage: 20,
  });

  React.useEffect(() => {
    callAPI();
  }, [props?.refresh]);

  const callAPI = async () => {
    // setLoading(true);
    try {
      const response =
        await API.API_Calls.FinancialManager.getAggregatedBalancessData({
          offSet: pageDetails?.current?.offSet,
          limit: pageDetails?.current?.limitPerPage,
          aggregateLevel: '1',
          walletNumber: userWallets?.[0].id,
          paspIds: checkAndReturnValues(UrpayPaspID),
          urpayAccountIds: undefined,
          currencies: checkAndReturnValues(UrpayCurrencies),
        });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setLoading(false);
        setResponseData(response?.currencies);
      }
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const renderCard = (cardData, index, isSingleCard) => {
    const currency = getCurrencyVal(cardData?.currency, t);
    return (
      <View
        {...getTestId('View.ffe0fdb7-9361-4e77-bee0-223b84080dcf')}
        key={`carousel- ${index}`}
        style={[
          styles.card,
          isSingleCard && {
            alignSelf: 'center',
            width: Util.Functions.GetDeviceDimensions().width - 64,
          },
        ]}>
        <Text
          {...getTestId('Text.ca83711f-2977-4272-991f-b8b18e91fb8d')}
          size={'12'}
          color={AppStylesV2.content_paragraph}
          align={'center'}
          style={styles.cardTitleText}>
          {t('FManager.Dashboard.Title1')}
        </Text>
        <AmountCurrency
          {...getTestId('AmountCurrency.828a47d7-7525-4f6c-a3b6-1c2f599decf0')}
          currency={currency}
          amount={cardData?.totalBalance}
          amountColor={AppStylesV2.content_heading}
          currencyColor={AppStylesV2.content_heading}
          currencyStyle={{marginBottom: 4, fontWeight: '590'}}
          amountStyleStyle={{fontWeight: '590'}}
          style={{marginBottom: 16}}
          amountSize={42}
          currencySize={24}
        />
      </View>
    );
  };

  return (
    <View
      {...getTestId('View.5ed82a03-328b-4e7e-b6d3-1f0561075a96')}
      style={styles.container}>
      <SectionHeader
        {...getTestId('SectionHeader.dd565316-e5de-47db-950d-0ca133f4905d')}
        titleProps={{
          label: t('FManager.Dashboard.Section2'),
          color: AppStylesV2.content_heading,
          size: '20',
          style: {
            fontWeight: '510',
          },
        }}
        containerStyle={styles.headerContainer}
      />
      {loading ? (
        <View {...getTestId('View.6f2bd929-751d-48f6-a4e4-9c6c337b1703')}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.280ba855-68a7-457b-ab1c-e23af7887ef8'
            )}
            size={'large'}
          />
        </View>
      ) : !responseData ? (
        <NoDataCard
          {...getTestId('NoDataCard.cb04a60d-d464-45b6-aaea-884c3073c96d')}
          onPress={callAPI}
        />
      ) : (
        <View
          {...getTestId('View.cf5554cb-d485-447e-b369-d4428a5b68d7')}
          style={styles.balanceContainer}>
          {renderCard(responseData?.[0], 0, true)}
        </View>
      )}
    </View>
  );
};

export default Balances;
