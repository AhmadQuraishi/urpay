// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from 'urpay/utils';
import {View, TouchableOpacity} from 'react-native';
import API from '../../api';
import {PrivateRoutes} from '../../routes/RoutesList';
import {
  getUserUpgradeConsumerRules,
  getUserWallets,
  getUserTierCode,
  getUserIsIdExpired,
} from 'urpay/redux/redux.selectors';
import {setUserUpgradeConsumerRules} from 'urpay/redux/redux.actions';
import {redirectUserToNafath} from 'src/container/searchService/funcations';
import {showModal} from 'src/features/dashboard/utils/util';
import {DASHBOARD_MODAL_NAME} from 'src/features/dashboard/constants';

type Props = {
  pageKey?: string,
  action?: 'hide' | 'popup' | 'disable',
  style?: any,
  children: React.Node,
};

type EntitleType = {
  entitled: boolean,
  type?: 'requiresParentApproval' | 'requiresValidation' | 'hidden',
};

type ParentApprovalModalRefProps = {
  open: () => void,
  close: () => void,
};

export const CheckValidation = (props: Props): React.Node => {
  const navigation = useNavigation();

  const userWallets = useSelector(getUserWallets);
  const userUpgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const tierCode = useSelector(getUserTierCode);
  const isIdExpired = useSelector(getUserIsIdExpired);

  const [entitled, setEntitled] = React.useState<EntitleType>({
    entitled: false,
  });

  const dispatch = useDispatch();

  const requiresNafathRedirection = redirectUserToNafath({
    userTier: userWallets[0].tier,
  });

  React.useEffect(() => {
    getRules();
  }, [
    isIdExpired,
    userWallets[0]?.tier,
    userUpgradeConsumerRules?.hasPendingLinkToFamilyRequest,
  ]);

  const isKidAccount = React.useMemo(
    () => ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode),
    [tierCode]
  );

  const getRules = async () => {
    let checkTier = ![
      Util.Constants.TIERS_LIST.C,
      Util.Constants.TIERS_LIST.PAYROLL_ID,
      Util.Constants.TIERS_LIST.D,
      Util.Constants.TIERS_LIST.VISITOR,
      Util.Constants.TIERS_LIST.PREMIUM,
      Util.Constants.TIERS_LIST.MUSANED_PAYROLL,
    ].includes(userWallets[0].tier);
    // to reverse the entitled state and the user can use the app after nafath verification
    if (!checkTier) {
      setEntitled({
        entitled: false,
      });
    }
    const response = await API.API_Calls.ConsumerMng.upgradeConsumerRules();
    dispatch(setUserUpgradeConsumerRules(response.body));
    if (response.withError === true) {
      return;
    } else if (
      response.body?.hasPendingLinkToFamilyRequest &&
      !response.body?.isVerifiedByProspect
    ) {
      setEntitled({
        entitled: true,
        type: 'requiresParentApproval',
      });
    } else if (checkTier && !isKidAccount) {
      setEntitled({
        entitled: true,
        type: 'requiresValidation',
      });
    } else if (isIdExpired) {
      setEntitled({
        entitled: true,
        type: 'expiredID',
      });
    } else {
      setEntitled({
        entitled: false,
      });
    }
  };
  //we can force a behaviour using the "action" prop.
  // i.e we can override back-end value in entitled.type with our own custom action

  //if the props.action/entitled.type is 'popup'
  const handlePress = async () => {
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
      {!entitled?.entitled || userUpgradeConsumerRules?.isVerifiedByProspect ? (
        props.children
      ) : (entitled?.entitled && entitled?.type === 'hidden') ||
        (!entitled?.entitled && props?.action === 'hide') ? null : (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.f705ea71-3925-4450-b4d6-664ad5061618'
          )}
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
