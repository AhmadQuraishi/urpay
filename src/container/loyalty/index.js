
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import TextV2 from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {PrivateRoutes as PRV_Routes} from '../../routes/RoutesList';
import {SummeryPageWrapper} from '../../components/summaryWrapper';
import type {ReducerTypes} from 'urpay/redux/redux.reducers';
import {ListItem} from '../../components/MenuListItem';
import moment from 'moment';
import {getLoyaltyDetails} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';

function LoyaltyMainPage(props) {

  const { AppStylesV2 }  = useTheme()
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const loyaltyDetails = useSelector(getLoyaltyDetails);

  const buttonConfigs = [
    {
      iconName: 'redeemPoint',
      bgColor: AppStylesV2.new_text_color_1,
      fill: 'none',
      text: t('Mokafaa.Dash1.Lable1'),
      action:
        loyaltyDetails?.availableBalance > 0
          ? () =>
              navigation.navigate('TopUpRoutes', {
                screen: PRV_Routes.TOPUP.LOYALTY.AMOUNT,
              })
          : () => {},
      disabled: loyaltyDetails?.availableBalance <= 0,
      isComingSoon: false,
    },
    {
      iconName: 'transferPoints',
      bgColor: AppStylesV2.primary_turquoise,
      text: t('Mokafaa.Dash1.Lable2'),
      disabled: true,
      isComingSoon: true,
    },
    {
      iconName: 'whiteBag',
      bgColor: AppStylesV2.new_color_11,
      fill: AppStylesV2.content_inverted,
      text: t('Mokafaa.Dash1.Lable3'),
      disabled: true,
      isComingSoon: true,
    },
    {
      iconName: 'calendar',
      bgColor: AppStylesV2.new_color_15,
      text: t('Mokafaa.Dash1.Lable4'),
      disabled: true,
      isComingSoon: true,
    },
  ];

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);
  function numberWithCommas(x) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  const formatDate = React.useCallback((date) => {
    return moment(date).format('DD.MM.YYYY');
  }, []);

  return (
    <View

{...getTestId('View.9c8f6f64-85a5-4e6e-af5c-f82100979847')}
      style={{
        flex: 1,
        width: '100%',
      }}>
      <SummeryPageWrapper
{...getTestId('SummeryPageWrapper.0f90ed46-bd2d-4984-920f-2efd6b7489fe')}
>
        {/*First Component*/}

        <View
{...getTestId('View.2899b662-da3a-497c-a6f6-25e70ec564ea')}
 style={{width: '100%', padding: AppStylesV2.page_padding}}>
          <AppHeader
            style={{paddingLeft: 0, paddingRight: 0}}
            bgColor={AppStylesV2.gradiant_color_1}
            leftIcon={{
              icon: 'mokafaaLoylty',
              iconBgColor: AppStylesV2.background_default,
              size: 20,
              leftText: [t('Mokafaa.Dash1.Label5'), loyaltyDetails?.argId],
              action: () =>
                navigation.navigate(PRV_Routes.LOYALTY.LOYALTY_PROFILE),
            }}
            rightIcon={[
              {
                icon: 'Cancel',
                action: () =>
                  navigation.navigate(PRV_Routes.DASHBOARD.DASHBOARD),
                iconBgColor: AppStylesV2.background_light_10,
                fill: AppStylesV2.content_inverted,
              },
            ]}
          />
          <View

{...getTestId('View.23ac8270-30ac-4aaf-9c7e-54cd5aadf0a7')}
            sylte={{
              height: 200,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <PageSpace
{...getTestId('PageSpace.dd666e2b-130c-444c-a026-dce3a3556145')}
 />
            <TextV2

{...getTestId('TextV2.84ae7ec1-a3d3-4a2b-a875-3228636de418')}
              size={12}
              align={'center'}
              color={AppStylesV2.background_light_60}>
              {t('Mokafaa.Dash1.Title1')}
            </TextV2>
            <PageSpace
{...getTestId('PageSpace.59cdb022-349a-4c45-adb7-f48dc398e090')}
 size={5} />
            <TextV2
{...getTestId('TextV2.154e6b76-e648-4c03-b601-2dd26518ad30')}
 size={42} align={'center'} color={AppStylesV2.content_inverted}>
              {numberWithCommas(loyaltyDetails?.availableBalance)}
              <TextV2
{...getTestId('TextV2.1cde168d-0a2e-4944-ba0f-30fc7d1c0866')}
 size={30} color={AppStylesV2.content_inverted}>
                pts
              </TextV2>
            </TextV2>

            <PageSpace
{...getTestId('PageSpace.14ad2d32-6ef5-4589-9e8a-081e1d566d71')}
 />
            <TextV2

{...getTestId('TextV2.5f24176c-a3da-4517-814d-c0c117af2868')}
              size={14}
              align={'center'}
              color={AppStylesV2.background_light_60}>
              {loyaltyDetails?.nextExpiringPoints||0} {t('Mokafaa.Dash1.Hint2')}{'\n'}
              {formatDate(loyaltyDetails?.nextExpiryDate)}
            </TextV2>
          </View>
        </View>

        {/* Second Component*/}
        <View
{...getTestId('View.8f5846b7-6624-43df-9cbb-3e65a7f564dd')}
 style={{padding: AppStylesV2.page_padding}}>
          {buttonConfigs.map((config, index) => (
            <React.Fragment

 key={index}>
              <PageSpace
{...getTestId('PageSpace.81cb09d6-873a-4dd8-92aa-a069c8c0594e.'+index)}
 />
              {typeof config.action === 'function' ? (
                <ListItem
                index={index}
{...getTestId('ListItem.c1c2e612-edc2-4f56-b12a-79f404557e83.'+index)}
                  isCard={true}
                  text={config.text}
                  containerStyle={{opacity: config.disabled === true ? 0.4 : 1}}
                  icon={{
                    name: config.iconName,
                    bgColor: config.bgColor,
                    fill: config.fill,
                  }}
                  onPress={config.action}
                />
              ) : (
                <ListItem
                index={index}
{...getTestId('ListItem.a0ea61f6-2ca8-48b4-a087-48f5d3c5db06.'+index)}
                  isCard={true}
                  text={config.text}
                  containerStyle={{opacity: config.disabled === true ? 0.4 : 1}}
                  icon={{
                    name: config.iconName,
                    bgColor: config.bgColor,
                    fill: AppStylesV2.background_positive,
                  }}
                  isComingSoon={config.isComingSoon}
                />
              )}
            </React.Fragment>
          ))}
        </View>
      </SummeryPageWrapper>
    </View>
  );
}

export default LoyaltyMainPage;
