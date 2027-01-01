// @flow

import getTestId from 'urpay/utils/getTestId';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import {AppHeader} from '../../../components/AppHeaderV2';
import Text from '../../../components/TextV2';
import {BankCredentials} from './bankCredentials';
import {TopUp_Options} from './options';

import {
  SetIsTabsShowing,
  SetIsTabsTransparent,
} from 'urpay/redux/redux.actions';
import {SummeryPageWrapper} from '../../../components/summaryWrapper';
import {getIsMiniDashboard} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from '../../../routes/RoutesList';
import Tooltip from './tooltip';
import {Util} from 'urpay/utils';
import {mmkvStorage} from 'urpay/hooks';
import {topupUtils} from 'src/container/addMoney/utils';
import AppContext from 'urpay/utils/AppContext';
import {DESTINATION_ROUTE_ADD_MONEY_FLOW} from 'urpay/utils/AppContext';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const TopUpMain: * = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const params = props?.route?.params;

  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const IsMiniDashboard = useSelector(getIsMiniDashboard);

  const [isTooltipVisible, setIsTooltipVisible] = React.useState(false);

  React.useEffect(() => {
    topupUtils.GetSavedCards();
    dispatch(SetIsTabsShowing(false));
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      checkForTooltip();
    }, [])
  );

  const goBack = async () => {
    if (params?.comeFrom === PrivateRoutes.REMITTANCE.INTERNATIONAL_TRANSFER) {
      navigation.navigate(PrivateRoutes.MAIN_TABS.TRANSFER, {
        screen: PrivateRoutes.REMITTANCE.INTERNATIONAL_REMITTANCE_DASHBOARD,
      });
      return;
    }

    if (IsMiniDashboard) {
      dispatch(SetIsTabsTransparent(true));
    } else {
      dispatch(SetIsTabsTransparent(false));
    }
    AppContext.put(DESTINATION_ROUTE_ADD_MONEY_FLOW, null);
    navigation.goBack();
  };

  const checkForTooltip = async () => {
    const isTooltipDisplayed = mmkvStorage.getBoolean(
      Util.Constants.MMKV_KEYS.TOPUP_TOOLTIP_DISPLAYED
    );
    setIsTooltipVisible(!isTooltipDisplayed);
    if (!isTooltipDisplayed) {
      mmkvStorage.set(Util.Constants.MMKV_KEYS.TOPUP_TOOLTIP_DISPLAYED, true);
    }
  };

  return (
    <View
      {...getTestId('View.55209ee8-4467-4f65-93eb-0d36c90ddc32')}
      style={{flex: 1, backgroundColor: AppStylesV2.background_default}}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.d69c0ca5-a3c8-4ec7-8b48-504b4a3a8bac'
        )}>
        <View {...getTestId('View.d61204c5-a2ff-4f09-9058-5fbca4e81974')}>
          <AppHeader
            type="ACTION"
            headerText={t('Home.AccountDetails.Header')}
            headerColor={AppStylesV2.content_inverted}
            bgColor={'transparent'}
            leftIcon={{
              icon: 'ArrowLeft',
              fill: AppStylesV2.content_inverted,
              action: goBack,
              size: 18,
            }}
            statusBarStyle={'light-content'}
            rightIcon={[
              {
                icon: 'dashboard#SettingIcon',
                action: () => navigation.navigate(PrivateRoutes.TOPUP.SETTINGS),
                fill: AppStylesV2.content_inverted,
                size: 18,
              },
            ]}
          />
          <Tooltip hint={t('Topup.Tooltip')} visible={isTooltipVisible} />
          <View
            {...getTestId('View.f8cfbf96-9aea-477c-9996-82a2d6a1edf6')}
            style={{padding: AppStylesV2.page_padding}}>
            <Text
              {...getTestId('Text.3ebefcb8-253c-4958-b4ed-e6b4a06d98c4')}
              color={AppStylesV2.background_light_60}
              size={'16'}
              weight={'light'}
              align={'center'}>
              {t('Home.AccountDetails.Decription')}
            </Text>
            <BankCredentials
              {...getTestId(
                'BankCredentials.dad7ca24-f1ce-47ed-8eae-b87d50600832'
              )}
            />
          </View>
        </View>
        <TopUp_Options
          {...getTestId('TopUp_Options.33bf6bf2-47b6-4f11-84d5-7e48d1572ad9')}
        />
      </SummeryPageWrapper>
    </View>
  );
};
