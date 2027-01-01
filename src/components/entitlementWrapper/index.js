// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {DeviceEventEmitter, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {
  getUserFamilyPermissions,
  getUserTierCode,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import API from '../../api';

type Props = {
  pageKey?: string,
  style?: any,
  children?: React$Node,
};

export const EntitlementWrapper = (props: Props) => {
  const familyPermissions = useSelector(getUserFamilyPermissions);
  const tierCode = useSelector(getUserTierCode);

  const [entitled, setEntitled] = React.useState(
    Util.Functions.IsItemEntitled(props?.pageKey)
  );
  const isKidAccount = React.useMemo(
    () => ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode),
    [tierCode]
  );

  React.useEffect(() => {
    checkEnt();
  }, [familyPermissions]);

  const checkEnt = () => {
    if (isKidAccount) {
      const checkFeatureDisabled = Util.Functions.IsFeatureDisabled(
        familyPermissions,
        props.pageKey
      );

      if (checkFeatureDisabled) {
        setEntitled({
          entitled: false,
          disableAction: 'feature',
        });
        return;
      }
    }
  };

  //we can force a behaviour using the "action" prop.
  // i.e we can override back-end value in entitled.type with our own custom action

  //if the props.action/entitled.type is 'popup'
  const handlePress = () => {
    if (!entitled?.disableAction) return;
    switch (entitled.disableAction) {
      //no 'hidden' type here because if it's hidden it cannot be clicked
      case 'disabled':
        // do something about disabled type
        return;
      case 'popup':
        //GenericModalAlert component
        return DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.NAV_BLOCKED_ALERT,
          entitled
        );
      case 'feature':
        return DeviceEventEmitter.emit(
          Util.Constants.EVENTS_LIST.FEATURE_DISABLED_ALERT
        );
    }
  };

  return (
    <>
      {entitled?.entitled || entitled?.entitled === null ? (
        props.children
      ) : !entitled?.entitled && entitled?.disableAction === 'hidden' ? null : (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.b71c81ba-32ea-499f-b635-9c8eb3803c00'
          )}
          disabled={entitled?.disableAction === 'disabled'}
          style={[{flex: 1}, props.style]}
          onPress={handlePress}>
          <View
            {...getTestId('View.1dfd0333-988e-47e4-92de-ea7d5920fe5f')}
            pointerEvents={'none'}>
            {props.children}
          </View>
        </TouchableOpacity>
      )}
    </>
  );
};
