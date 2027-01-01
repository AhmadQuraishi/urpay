import React, {memo} from 'react';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter, Modal, View} from 'react-native';
import {useSelector} from 'react-redux';
import {DASHBOARD_MODAL_NAME} from 'src/features/dashboard/constants';
import {showModal} from 'src/features/dashboard/utils/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  getUserConsumerStatus,
  getUserDetails,
  getUserIsIdAboutToExpire,
  getUserIsIdExpired,
  getUserIsKYCValid,
  getUserNumberOfDaysBeforeIdExpiry,
  getUserUpgradeConsumerRules,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import NavigationBar from '../../components/organisms/navigationBar/index';
import _ from 'lodash';

import {BottomTabBarProps} from '@react-navigation/bottom-tabs';
import {NavigationItem} from 'src/v2/components/molecules/navigationItem';

export interface IBottomNavigationController extends BottomTabBarProps {
  navigationItems: NavigationItem[];
}

const BottomNavigationController: React.FC<IBottomNavigationController> = ({
  descriptors,
  navigation,
  state,
  navigationItems,
}) => {
  const {t} = useTranslation();

  const userUpgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const userWallets = useSelector(getUserWallets);
  const userConsumerStatus = useSelector(getUserConsumerStatus);
  const isIdAboutToExpire = useSelector(getUserIsIdAboutToExpire);
  const numberOfDaysBeforeIdExpiry = useSelector(
    getUserNumberOfDaysBeforeIdExpiry
  );
  const isIdExpired =
    useSelector(getUserIsIdExpired) ||
    (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0);
  const userDetails = useSelector(getUserDetails);

  const [showMoreMenu, setShowMoreMenu] = React.useState(false);

  const isKYCValid = useSelector(getUserIsKYCValid);

  const onUserBlocked = () => {
    showModal(DASHBOARD_MODAL_NAME.BLOCK_USER);
  };
  const closeModal = React.useCallback(() => {
    setShowMoreMenu(false);
  }, [showMoreMenu]);

  const hasAbnormalDeviceLogin = _.some(userDetails?.blocks, {
    blockReason: 'ABNORMAL_DEVICE_LOGIN',
  });

  const onPress = React.useCallback(
    (index: number) => {
      const isFocused = state.index === index;
      const route = state.routes[index];
      const {options} = descriptors[route.key];
      const pageKey = options['pageKey'];
      //Entitlements
      const checkEnt = Util.Functions.IsItemEntitled(pageKey);
      if (hasAbnormalDeviceLogin) {
        onUserBlocked();
        return;
      }
      if (checkEnt.entitled === false) {
        DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.NAV_BLOCKED_ALERT,
          checkEnt
        );
        return;
      }

      if (
        [1, 2, 3].includes(index) &&
        userWallets[0].tier === Util.Constants.TIERS_LIST.A
      ) {
        if (userUpgradeConsumerRules?.hasPendingLinkToFamilyRequest) {
          showModal(DASHBOARD_MODAL_NAME.PARENT_APPROVAL);
        } else {
          navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
        }
        return;
      }
      if (
        [1, 2, 3].includes(index) &&
        isIdExpired &&
        userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR
      ) {
        showModal(DASHBOARD_MODAL_NAME.VISITOR_ID_EXPIRED);
        return;
      }

      if ((index === 1 || index === 2 || index === 3) && !isKYCValid) {
        if (userDetails?.kycDate) {
          showModal(DASHBOARD_MODAL_NAME.KYC);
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

      if (route.name === 'MoreNav') {
        setShowMoreMenu(true);
      } else {
        if (
          [1, 2].indexOf(index) > -1 &&
          (userConsumerStatus !== Util.Constants.USER_STATUS.ACTIVE ||
            Util.Constants.OLD_TIER_LIST.includes(userWallets[0].tier))
        ) {
          if (userUpgradeConsumerRules?.hasPendingLinkToFamilyRequest) {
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
              screen: PrivateRoutes.CARDS.CARDS_DASHBOARD,
            });
          } else if (route.name === PrivateRoutes.DASHBOARD.DASHBOARD) {
            navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD, {
              screen: PrivateRoutes.DASHBOARD.DASHBOARD,
            });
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
    ]
  );
  return (
    <View>
      <NavigationBar
        items={navigationItems}
        onItemPress={(_, index) => onPress(index)}
        state={state}
      />

      {/* <Modal visible={showMoreMenu} animationType={'slide'}>
                <Navigation_MoreNav
                    state={state}
                    navigation={navigation}
                    descriptors={descriptors}
                    close={closeModal} route={''}/>
            </Modal> */}
    </View>
  );
};

export default React.memo(BottomNavigationController);
