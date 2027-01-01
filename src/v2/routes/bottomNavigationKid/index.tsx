import React from 'react';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  getUserConsumerStatus,
  getUserDetails,
  getUserFamilyPermissions,
  getUserIsIdAboutToExpire,
  getUserIsIdExpired,
  getUserIsKYCValid,
  getUserNumberOfDaysBeforeIdExpiry,
  getUserTierDetails,
  getUserUpgradeConsumerRules,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import NavigationBar from '../../components/organisms/navigationBar/index';
import _ from 'lodash';

import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {NavigationItem} from 'src/v2/components/molecules/navigationItem';
import { SetToast } from 'urpay/redux/redux.actions';
import { showModal } from 'src/v2/features/dashboard/utils/util';
import { DASHBOARD_MODAL_NAME } from 'src/v2/features/dashboard/constants';

export interface IBottomNavigationController extends BottomTabBarProps {
  navigationItems: NavigationItem[];
}

const BottomNavigationKid: React.FC<IBottomNavigationController> = ({
  descriptors,
  navigation,
  state,
  navigationItems,
}) => {

  const userUpgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const userConsumerStatus = useSelector(getUserConsumerStatus);
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const userWallets = useSelector(getUserWallets);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const familyPermissions = useSelector(getUserFamilyPermissions);
  const isKYCValid = useSelector(getUserIsKYCValid);
  const consumerStatus = useSelector(getUserConsumerStatus);
  const tierDetails = useSelector(getUserTierDetails);
  const isIdAboutToExpire = useSelector(getUserIsIdAboutToExpire);
  const numberOfDaysBeforeIdExpiry = useSelector(
    getUserNumberOfDaysBeforeIdExpiry
  );
  const isIdExpired =
    useSelector(getUserIsIdExpired) ||
    (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0);
  const [showMoreMenu, setShowMoreMenu] = React.useState(false);
  const userDetails = useSelector(getUserDetails);

  const openPayTransferModal = () => {
    if (isKycValid) {
      navigation.navigate(PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY);
    } else {
      dispatch(SetToast(t('Family.IncompleteInfo.ErrorMsg'), 'danger'));
    }
  };

  const isKycValid = React.useMemo(
    () =>
      isKYCValid && ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierDetails.code),
    [isKYCValid, tierDetails.code]
  );

  const closeModal = React.useCallback(() => {
    setShowMoreMenu(false);
  }, [showMoreMenu]);
  const onUserBlocked = () => {
    showModal(DASHBOARD_MODAL_NAME.BLOCK_USER);
  };
  const onKidBlocked = () => {
    showModal(DASHBOARD_MODAL_NAME.KID_BLOCKED);
  };
  const hasAbnormalDeviceLogin = _.some(userDetails?.blocks, {
    blockReason: 'ABNORMAL_DEVICE_LOGIN',
  });
  const isKidBlocked =
    consumerStatus === Util.Constants.USER_STATUS.BLOCKED;

  const onPress = React.useCallback(
    (index: number) => {
      const isFocused = state.index === index;
      const route = state.routes[index];
      const {options} = descriptors[route.key];
      const pageKey = options['pageKey'];
      const checkFeatureDisabled = Util.Functions.IsFeatureDisabled(
        familyPermissions,
        pageKey
      ); 
      if (hasAbnormalDeviceLogin) {
        onUserBlocked();
        return;
      }
      if (isKidBlocked) {
        onKidBlocked();
        return;
      }
      if (
        checkFeatureDisabled &&
        userWallets[0].tier !== Util.Constants.TIERS_LIST.A
      ) {
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.FEATURE_DISABLED_ALERT
        );
        return;
      }
  
      if ([1, 2, 3].includes(index)) {
        if (upgradeConsumerRules?.hasPendingLinkToFamilyRequest) {
          showModal(DASHBOARD_MODAL_NAME.PARENT_APPROVAL);
          return;
        } else if (upgradeConsumerRules?.requiresParentVerification) {
          navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
          return;
        } else if (!isKycValid || !userDetails?.kycDate) {
          showModal(DASHBOARD_MODAL_NAME.KYC);
          return;
        } else if (upgradeConsumerRules?.requiresNafath) {
          navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
          return;
        } else if (upgradeConsumerRules?.requiresNafath) {
          navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
          return;
        } else if (isIdExpired) {
          dispatch(SetToast(t('FamilyWalletKidID.ErrorMsg'), 'danger'));
          return;
        }
      }
  
      //Entitlements
      const checkEnt = Util.Functions.IsItemEntitled(pageKey);
      if (checkEnt.entitled === false) {
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.NAV_BLOCKED_ALERT,
          checkEnt
        );
        return;
      }
  
      if (index === 1 && userWallets[0].tier === Util.Constants.TIERS_LIST.A) {
        if (upgradeConsumerRules?.hasPendingLinkToFamilyRequest) {
          showModal(DASHBOARD_MODAL_NAME.PARENT_APPROVAL);
        } else {
          navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
        }
        return;
      }
      if (index === 1 && userWallets[0].tier === Util.Constants.TIERS_LIST.B) {
        Util.Functions.Alert(
          t('general.upgrade'),
          t('general.messages.33'),
          '32',
          t('general.upgrade'),
          t('general.cancel'),
          (id, isSuccess) => {
            if (isSuccess) {
              navigation.navigate(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
            }
          }
        );
        return;
      }
      if (index === 1 && isIdExpired) {
        navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_EXPIRED_ID_KYC);
        return;
      }
  
      if (route.name === 'Pay') {
        // no-undef
        // payRef.current.open('top');
        return;
      }
  
      if (route.name === 'MoreNav') {
        setShowMoreMenu(true);
      } else {
        if (
          [1, 2].indexOf(index) > -1 &&
          consumerStatus !== Util.Constants.USER_STATUS.ACTIVE
        ) {
          if (upgradeConsumerRules?.hasPendingLinkToFamilyRequest) {
            showModal(DASHBOARD_MODAL_NAME.PARENT_APPROVAL);
          } else {
            navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
          }
          return;
        }
        const event = navigation.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });
        if (!isFocused && !event.defaultPrevented) {
          if (route.name === PrivateRoutes.CARDS.CARDS_LIST) {
            navigation.navigate(PrivateRoutes.CARDS.CARDS_LIST, {
              screen: 'transactions',
            });
          } else if (route.name === PrivateRoutes.DASHBOARD.DASHBOARD) {
            navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD, {
              screen: PrivateRoutes.DASHBOARD.DASHBOARD,
            });
          }
          if (index === 2) {
            if (isKycValid) openPayTransferModal();
            else
              dispatch(SetToast(t('Family.IncompleteInfo.ErrorMsg'), 'danger'));
          } else {
            navigation.navigate(route.name);
          }
        }
      }
    },
    [
      state,
      navigation,
      descriptors,
      userUpgradeConsumerRules,
      userConsumerStatus,
      userWallets,
      isKYCValid,
      isKidBlocked,
    ]
  );
  return (
    <View style={isKidBlocked ? {opacity: 0.5} : undefined}>
      <NavigationBar
        items={navigationItems}
        onItemPress={(_, index) => onPress(index)}
        state={state}
      />
    </View>
  );
 
};

export default React.memo(BottomNavigationKid);
