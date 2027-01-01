import {useNavigation} from '@react-navigation/native';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';

import {useIsWalkGameOpened} from 'src/features/walkingThirtyMinGame/utils/useIsWalkGameOpened';
import {
  getFamilyDependentProspects,
  getFamilyMembers,
  getLoyaltyDetails,
  getUserDetails,
  getUserIsAddressFilled,
} from 'urpay/redux/redux.selectors';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {useGiftEntry} from 'src/v2/features/gift/hooks';
import AppContext, {DASHBOARD_SERVICES_KEY} from 'urpay/utils/AppContext';
import {getActionHandlers} from './servicesListActions';
import {Util} from 'urpay/utils/index';
import {baseServicesList} from './servicesListConfig';

const useServicesList = ({isSearch = false}) => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {AppStylesV2} = useTheme();

  const UserDetails = useSelector(getUserDetails);
  const loyaltyDetails = useSelector(getLoyaltyDetails);
  const familyMembers = useSelector(getFamilyMembers);
  const familyDependentProspects = useSelector(getFamilyDependentProspects);
  const [version, setVersion] = useState(1);
  const isAddressFilled = useSelector(getUserIsAddressFilled);
  const {
    isFamily,
    checkFamily,
    isLoading: isCheckFamilyLoading,
    isProspect,
  } = useCheckFamily();
  // const {checkEsim} = useCheckEsim();
  const {gameWalkNavigation} = useIsWalkGameOpened();
  const {navigateToGiftEntry} = useGiftEntry();

  useEffect(() => {
    const removeEvent = DeviceEventEmitter.addListener(
      DASHBOARD_SERVICES_KEY,
      (data) => {
        console.log(
          'DeviceEventEmitter',
          DASHBOARD_SERVICES_KEY,
          data,
          version
        );
        setVersion((prev) => prev + 1);
      }
    );
    return () => removeEvent.remove();
  }, [version]);

  useEffect(() => {
    checkFamily();
  }, []);

  const isServiceEntitled = useCallback(
    (service) => {
      const pageKey = service.pageKey;
      const isUserActive =
        UserDetails.checkUserStatus === Util.Constants.USER_STATUS.ACTIVE;

      if (
        pageKey === Util.Constants.ITEM_ENTITLEMENTS.EIDIYA_2025 &&
        !isUserActive
      )
        return false;

      return Util.Functions.IsItemEntitled(pageKey).entitled;
    },
    [UserDetails]
  );

  const actionHandlers = useMemo(
    () =>
      getActionHandlers({
        navigation,
        dispatch,
        UserDetails,
        familyMembers,
        familyDependentProspects,
        loyaltyDetails,
        // checkEsim,
        gameWalkNavigation,
        navigateToGiftEntry,
        isAddressFilled,
      }),
    [
      navigation,
      dispatch,
      UserDetails,
      familyMembers,
      familyDependentProspects,
      loyaltyDetails,
      // checkEsim,
      gameWalkNavigation,
      navigateToGiftEntry,
      isAddressFilled,
    ]
  );

  const featureFlags = useMemo(() => Util.RemoteConfig.getFeatureFlags(), []);

  const servicesListV2 = useMemo(() => {
    const customOrdredServices = AppContext.get(DASHBOARD_SERVICES_KEY, true);

    return baseServicesList(isSearch, AppStylesV2)
      .map((service) => {
        const pageKey = service.pageKey || '';
        let featureFlag = featureFlags[pageKey];
        const action = actionHandlers[service.actionId];
        const order = customOrdredServices?.[pageKey];

        if (order !== undefined && featureFlag?.order >= 0) {
          featureFlag = {...featureFlag, order};
        }

        return {
          ...service,
          ...featureFlag,
          action: action,
          enabled: isServiceEntitled(service),
          order: featureFlag?.order,
        };
      })
      .filter((item) => item.enabled)
      .sort((a, b) => a.order - b.order);
  }, [version, AppStylesV2, isSearch, featureFlags, actionHandlers, isServiceEntitled]);

  return {
    servicesListV2,
    isFamily,
    isCheckFamilyLoading,
    familyDependentProspects,
    isProspect,
  };
};

export default useServicesList;
