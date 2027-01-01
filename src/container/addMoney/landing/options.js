// @flow

import {useNavigation} from '@react-navigation/native';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Platform, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {getSavedCards} from 'urpay/redux/redux.selectors/SavedCards.selectors';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import CardV2 from '../../../components/CardV2';
import Icon from '../../../components/IconsV2';
import {ListItem} from '../../../components/MenuListItem';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import {TireEntitlement} from 'src/components/TireEntitlement';
import Text from '../../../components/TextV2';
import {PrivateRoutes} from '../../../routes/RoutesList';
import styles from '../style';
import {topupUtils} from 'src/container/addMoney/utils';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {};

export const TopUp_Options: * = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const savedCards = useSelector(getSavedCards);
  const [showMoneyRequestOptions, setShowMoneyRequestOptions] =
    React.useState(false);

  const navigateTopUp = (type) => {
    if (typeof props.onOptionSelect === 'function') {
      props.onOptionSelect();
    }
    const defaultCardFilter = topupUtils.DefaultCard(savedCards);
    switch (type) {
      case topupOptionsList.CARDS:
        console.log(defaultCardFilter, 'defaultCardFilter');
        const data = defaultCardFilter
          ? topupUtils.CardData(defaultCardFilter)
          : null;

        navigation.navigate('TopUpRoutes', {
          screen: PrivateRoutes.TOPUP.SELECT_CARD,
          params: {
            enterAmountFlow: true,
            cardInfo: data,
          },
        });
        break;
      case topupOptionsList.LOYALTY:
        navigation.navigate('TopUpRoutes', {
          screen: PrivateRoutes.TOPUP.LOYALTY.AMOUNT,
        });
        break;
      case topupOptionsList.REQUEST_MONEY:
        navigation.navigate(PrivateRoutes.DASHBOARD.REQUEST_MONEY);
        break;
      case topupOptionsList.REQUEST_MONEY_QR:
        navigation.navigate(PrivateRoutes.REQUEST_MONEY_QR.ENTER_AMOUNT);
        break;
      case topupOptionsList.APPLE_PAY:
        navigation.navigate('TopUpRoutes', {
          screen: PrivateRoutes.TOPUP.TOPUP_APPLE_PAY,
          params: {
            topUpOption: topupOptionsList.APPLE_PAY,
          },
        });
        break;
    }
  };

  const enableRequestMoneyOptions = () => {
    setShowMoneyRequestOptions(!showMoneyRequestOptions);
  };

  return (
    <View
      {...getTestId('View.1808b702-1302-4608-8876-3d098897a9cf')}
      style={{padding: AppStylesV2.page_padding, paddingTop: 32}}>
      <ListItem
        {...getTestId('ListItem.2318929c-3b25-4782-874a-9ace2f6af636')}
        text={t('Home.AddMoney.IconicButton1')}
        onPress={navigateTopUp.bind(this, topupOptionsList.CARDS)}
        icon={{name: 'Cards', bgColor: AppStylesV2.secondary_pink}}
        isCard={true}
        index={0}
        backgroundColor={AppStylesV2.background_light}
        containerStyle={style.cardsContainerStyles}
        textCardColor={AppStylesV2.content_heading}
      />
      <PageSpace
        {...getTestId('PageSpace.fadae4fa-5a02-4116-ba6f-4efb2c1e245b')}
        size={10}
      />
      <TireEntitlement
        {...getTestId('TairEntitlement.91ccb965-60a7-4972-ab51-64d86d471b19')}
        tair={Util.Constants.TIERS_LIST.VISITOR}>
        <ListItem
          {...getTestId('ListItem.9cda9e8c-f52c-48e9-ad2d-2efbe9b25bb2')}
          text={t('Home.AddMoney.IconicButton2')}
          onPress={navigateTopUp.bind(this, topupOptionsList.LOYALTY)}
          icon={{
            name: 'Mokafaa2',
            bgColor: AppStylesV2.background_action, // Need to enhance it in future '#1F18F5'
            iconFill: AppStylesV2.background_light,
          }}
          isCard={true}
          index={1}
          backgroundColor={AppStylesV2.background_light}
          containerStyle={style.cardsContainerStyles}
          textCardColor={AppStylesV2.content_heading}
        />
      </TireEntitlement>
      <PageSpace
        {...getTestId('PageSpace.12b245a6-ff62-48ad-b034-a22caae6ac86')}
        size={8}
      />
      <ListItem
        {...getTestId('ListItem.2174929c-3b25-4782-874a-8cae2f6af636')}
        text={t('Home.AddMoney.IconicButton5')}
        onPress={enableRequestMoneyOptions}
        icon={{name: 'RequestMoney3', bgColor: AppStylesV2.solid_color_21}}
        isCard={true}
        index={2}
        backgroundColor={AppStylesV2.background_light}
        containerStyle={style.cardsContainerStyles}
        textCardColor={AppStylesV2.content_heading}
      />
      {showMoneyRequestOptions && (
        <View
          style={{
            alignSelf: 'stretch',
            flexDirection: 'row',
            marginTop: 8,
          }}>
          <ListItem
            {...getTestId('ListItem.2174929c-3b25-4782-874a-8cae2f6af636')}
            text={t('QRCode.Button')}
            onPress={navigateTopUp.bind(
              this,
              topupOptionsList.REQUEST_MONEY_QR
            )}
            icon={{name: 'QRIcon', bgColor: AppStylesV2.new_color_54,}}
            isCard={true}
            index={2}
            backgroundColor={AppStylesV2.background_light}
            size={30}
            textStyle={{
              fontSize: 12,
              letterSpacing: -0.1,
              color: AppStylesV2.content_heading,
            }}
            containerStyle={[
              style.cardsContainerStyles,
              {flex: 1, height: 54, marginRight: 2.5},
            ]}
          />
          <ListItem
            {...getTestId('ListItem.2174929c-3b25-4782-874a-8cae2f6af636')}
            text={t('MobileNumber.Button')}
            onPress={navigateTopUp.bind(this, topupOptionsList.REQUEST_MONEY)}
            icon={{name: 'ContactsV2', bgColor: AppStylesV2.solid_color_12}}
            isCard={true}
            index={2}
            backgroundColor={AppStylesV2.background_light}
            size={30}
            textStyle={{
              fontSize: 12,
              letterSpacing: -0.1,
              color: AppStylesV2.content_heading,
            }}
            containerStyle={[
              style.cardsContainerStyles,
              {flex: 1, height: 54, marginLeft: 2.5},
            ]}
          />
        </View>
      )}
      <PageSpace
        {...getTestId('PageSpace.fadae4fa-5a02-4392-ba6f-4efb2d2f245b')}
        size={10}
      />
      {Platform.OS === 'ios' && (
        <TouchableOpacity
          onPress={navigateTopUp.bind(this, topupOptionsList.APPLE_PAY)}>
          <CardV2
            index={2}
            {...getTestId('CardV2.7e0d9b79-8a9e-453c-9c6d-40852542e1e5')}
            withShadow={true}
            onPress={navigateTopUp.bind(this, topupOptionsList.APPLE_PAY)}
            style={style.cardStyle}
            backgroundColor={AppStylesV2.background_light}>
            <Icon
              {...getTestId('Icon.d118320e-5d8e-4c28-9b84-a1a89fef0332')}
              name={'AppleIcon2'}
              width={40}
              height={40}
            />
            <Text
              {...getTestId('Text.afe2b606-76cc-450e-8359-bb63541f0b05')}
              size={'16'}
              weight={'light'}
              color={AppStylesV2.content_body}
              style={{marginLeft: 8}}>
              {t('Home.AddMoney.IconicButton3')}
            </Text>
          </CardV2>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const topupOptionsList = {
  RAJHI_ACCOUNT: 'RAJHI-ACCOUNT',
  BANK_TRANSFER: 'BANK-TRANSFER',
  APPLE_PAY: 'APPLE-PAY',
  CARDS: 'CARDS',
  LOYALTY: 'LOYALTY',
  VOUCHER: 'VOUCHER',
  REQUEST_MONEY: 'REQUEST_MONEY',
  REQUEST_MONEY_QR: 'REQUEST_MONEY_QR',
};
