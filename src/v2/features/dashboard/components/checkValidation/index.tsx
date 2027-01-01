import React from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useNavigation} from '@react-navigation/core';
import {useSelector} from 'react-redux';
import getTestId from 'urpay/utils/getTestId';
import {Util} from 'urpay/utils';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  getUserUpgradeConsumerRules,
  getUserWallets,
  getUserTierCode,
  getUserIsIdExpired,
} from 'urpay/redux/redux.selectors';
import {redirectUserToNafath} from 'src/container/searchService/funcations';
import {showModal} from 'src/features/dashboard/utils/util';
import {DASHBOARD_MODAL_NAME} from 'src/v2/features/dashboard/constants';

type Props = {
  action?: 'hide' | 'popup' | 'disable';
  style?: any;
  children: React.ReactNode;
};

type EntitleType = {
  entitled: boolean;
  type?: 'requiresParentApproval' | 'requiresValidation' | 'hidden';
};

export const CheckValidation = (props: Props): React.ReactNode => {
  const navigation = useNavigation<any>();

  const userWallets = useSelector(getUserWallets);
  const userUpgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const tierCode = useSelector(getUserTierCode);
  const isIdExpired = useSelector(getUserIsIdExpired);

  const requiresNafathRedirection = redirectUserToNafath({
    userTier: userWallets?.[0]?.tier,
  });

  const isKidAccount = React.useMemo(
    () => ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode),
    [tierCode]
  );

  // Rules are only considered fetched once an actual API response is in Redux.
  // This key is returned by the backend but is not part of the reducer's
  // default state, so it distinguishes "never fetched" from a real response.
  const isUpgradeRulesFetched =
    userUpgradeConsumerRules?.requiresDigitalIdVerification !== undefined;

  const entitled: EntitleType = React.useMemo(() => {
    if (!isUpgradeRulesFetched) {
      return {entitled: false};
    }

    const checkTier = ![
      Util.Constants.TIERS_LIST.C,
      Util.Constants.TIERS_LIST.PAYROLL_ID,
      Util.Constants.TIERS_LIST.D,
      Util.Constants.TIERS_LIST.VISITOR,
      Util.Constants.TIERS_LIST.PREMIUM,
      Util.Constants.TIERS_LIST.MUSANED_PAYROLL,
    ].includes(userWallets?.[0]?.tier);

    if (
      userUpgradeConsumerRules?.hasPendingLinkToFamilyRequest &&
      !userUpgradeConsumerRules?.isVerifiedByProspect
    ) {
      return {entitled: true, type: 'requiresParentApproval'};
    }
    if (checkTier && !isKidAccount) {
      return {entitled: true, type: 'requiresValidation'};
    }
    if (isIdExpired) {
      return {entitled: true, type: 'expiredID'};
    }
    return {entitled: false};
  }, [
    isUpgradeRulesFetched,
    userUpgradeConsumerRules,
    userWallets,
    isKidAccount,
    isIdExpired,
  ]);

  const handlePress = () => {
    if (entitled?.type === 'requiresParentApproval') {
      showModal(DASHBOARD_MODAL_NAME.PARENT_APPROVAL);
    } else if (entitled?.type === 'expiredID') {
      if (userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR) {
        showModal(DASHBOARD_MODAL_NAME.VISITOR_ID_EXPIRED);
      } else {
        navigation.navigate(PrivateRoutes.DASHBOARD.UPDATE_EXPIRED_ID_KYC);
      }
    } else if (requiresNafathRedirection) {
      navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications);
    }
  };

  return (
    <>
      {!entitled?.entitled ||
      userUpgradeConsumerRules?.isVerifiedByProspect ? (
        props.children
      ) : (entitled?.entitled && entitled?.type === 'hidden') ||
        (!entitled?.entitled && props?.action === 'hide') ? null : (
        <TouchableOpacity
          {...getTestId('TouchableOpacity.f705ea71-3925-4450-b4d6-664ad5061618')}
          style={[props.style]}
          onPress={handlePress}>
          <View
            {...getTestId('View.74c9600c-e96f-4bd0-ba06-fa5518dd29aa')}
            pointerEvents={'none'}>
            {props.children}
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};