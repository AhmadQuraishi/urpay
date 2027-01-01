// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {StackActions, useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {useCheckFamily} from 'src/hooks/useCheckFamily';

export const CompleteKYC = (): React.Node => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute();
  const params = (route.params: {isOnboarding?: boolean});

  const {checkFamily} = useCheckFamily();
  const [loading, setLoading] = React.useState(false);

  const onPressDone = React.useCallback(async () => {
    try {
      setLoading(true);
      await checkFamily();
      setLoading(false);
      if (params?.isOnboarding) {
        navigation.dispatch(
          StackActions.replace(PrivateRoutes.DASHBOARD.PROFILE)
        );
      } else {
        navigation.dispatch(StackActions.pop(2));
      }
    } catch (err) {
      console.error(err);
      dispatch(SetToast(err.message, 'danger'));
    }
  }, [navigation, checkFamily, dispatch, params?.isOnboarding]);

  return (
    <View style={{height: '100%'}}>
      <SuccessScreenV2
        {...getTestId('SuccessScreen.40a6dd0b-abc0-42e5-b535-b35f0b294c50')}
        title={t('SuccessMsg.Title')}
        description={{text: t('FamilyWallet.SuccessKidInfo.Description')}}
        btn={{label: t('General.Done'), action: onPressDone, loading}}
      />
    </View>
  );
};
