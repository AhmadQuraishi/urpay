import React, { useCallback, useEffect } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import { useNavigation } from '@react-navigation/core';
import { RouteProp, useRoute } from '@react-navigation/native';
import queryClient from 'src/Query';
import {
  PremiumNavigationProp,
  PremiumStackParamList,
} from 'src/v2/features/premium/routes/types';
import { DeviceEventEmitter } from 'react-native';
import { Util } from 'src/util';
import { DASHBOARD_MODAL_NAME } from 'src/v2/features/dashboard/constants';
import { showModal } from 'src/v2/features/dashboard/utils/util.ts';

const PremiumSuccess: React.FC = () => {

  const navigation = useNavigation<PremiumNavigationProp>();
  const route = useRoute<RouteProp<PremiumStackParamList, 'PremiumSuccess'>>();
  const { activePlanCode, isSignatureIssued } = route.params || {};

  useEffect(() => {
    if (isSignatureIssued) {
      queryClient.invalidateQueries();
      DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.UPDATE_CARDS_SECTION);
    }
  }, [isSignatureIssued]);

  const onDonePress = useCallback(() => {
    navigation.popToTop();
    navigation.goBack();
    if (isSignatureIssued) {
      showModal(DASHBOARD_MODAL_NAME.CARD_ISSUED);
      return true
    }
    return false
  }, [navigation, isSignatureIssued]);

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'SuccessMsg.Title' }}
      messageLabel={{
        key: activePlanCode
          ? 'Subcription.ChangePlanSucc.Des'
          : 'Subcription.SuccessDescription',
      }}
      iconName="thumbUp"
      primaryButton={{ label: { key: 'General.Done' }, onCustomPress: onDonePress }}
    />
  );
};

export default React.memo(PremiumSuccess);
