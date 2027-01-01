// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/native';

import * as React from 'react';
import {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch} from 'react-redux';

import {
  ModalRoutes,
  PrivateRoutes as PRV_Routes,
} from '../../routes/RoutesList';
import DonationContainer from './components/DonationContainer';
import {ListItem} from '../../components/MenuListItem';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {EntitlementWrapper} from '../../components/entitlementWrapper';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';

export const Donations = (props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const [activeStep, setActiveStep] = React.useState(0);
  const dispatch = useDispatch();
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);
  const goBack = (step) => {
    navigation.goBack();
    setActiveStep(0);
  };

  return (
    <DonationContainer
      {...getTestId('DonationContainer.61882677-5aaf-4bf6-9936-6205deafecdb')}
      subTitle={'Donations.Types.Section'}
      title={'Donations.Types.Header'}
      marginTop={5}>
      <ListItem
        index={0}
        {...getTestId('ListItem.739fdcb5-2b73-41a7-a491-1c2d2e58f6c1')}
        type={'arrow'}
        text={t('Donations.Types.IconicButton1')}
        onPress={() =>
          navigation.navigate(PRV_Routes.PAYMENTS.DONATIONS_LIST, {
            close: () => goBack(),
          })
        }
        icon={{name: 'NormalDonationIcon', bgColor: AppStylesV2.new_color_39}}
        bgColor={AppStylesV2.new_color_39}
        withBorderBottom={true}
      />
      <EntitlementWrapper
        {...getTestId(
          'EntitlementWrapper.9526687a-7267-4ae8-b05a-c8ae1a1f73dd'
        )}
        pageKey={Util.Constants.ITEM_ENTITLEMENTS.DONATION_CASHBACK}
        action={'hide'}>
        <ListItem
          index={1}
          {...getTestId('ListItem.ffd78b5a-b709-4f65-afc0-59651227364d')}
          type={'arrow'}
          text={t('Donations.Types.IconicButton3')}
          onPress={() =>
            navigation.navigate(PRV_Routes.PAYMENTS.DONATIONS_CASHBACK, {
              close: () => goBack(),
            })
          }
          icon={{name: 'MoneyRequest', bgColor: AppStylesV2.sky_blue}}
          bgColor={AppStylesV2.sky_blue}
          withBorderBottom={false}
        />
      </EntitlementWrapper>
    </DonationContainer>
  );
};
const DONATIONS = [
  {
    label: 'Donations.Types.IconicButton1',
    icon: 'NormalDonationIcon',
    iconBgColor: '#07B293',
    route: PRV_Routes.PAYMENTS.DONATIONS_LIST,
  },
  {
    label: 'Donations.Types.IconicButton3',
    icon: 'MoneyRequest',
    iconBgColor: '#36C6CF',
    route: PRV_Routes.PAYMENTS.DONATIONS_CASHBACK,
  },
];

export default Donations;

const styles = StyleSheet.create({
  // the style is not used
  borderBottom: {
    opacity: 0.1,
    borderBottomWidth: 1,
    // borderBottomColor: AppStylesV2.border_default,
    // paddingVertical: 8,
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
    marginStart: 50,
    marginBottom: 16,
    // marginTop: 16,
    // marginEnd: 16,
  },
});
