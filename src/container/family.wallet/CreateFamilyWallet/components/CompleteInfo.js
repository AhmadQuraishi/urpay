// @flow

import {CommonActions, useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {PrivateRoutes} from 'src/routes/RoutesList';
import getTestId from 'urpay/utils/getTestId';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';

type Props = {
  onPressCompleteKyc: () => void | Promise<void>,
};

export const CompleteInfo = (props: Props): React.Node => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const state =
    React.useContext<CreateFamilyWalletContext>(MultiStepFlowContext);

  const onPressDone = React.useCallback(() => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: PrivateRoutes.MAIN_TABS.DASHBOARD_HOME}],
      })
    );
  }, [navigation, dispatch]);

  return (
    <View style={{height: '100%'}}>
      <SuccessScreenV2
        {...getTestId('SuccessScreen.40a6dd0b-abc0-42e5-b535-b35f0b294d50')}
        title={t('SuccessMsg.Title')}
        description={{text: t('FamilyWallet.Invitation.Description')}}
        btn={{
          label: t('General.Done'),
          action: onPressDone,
          loading: state.submitting,
        }}
        secondaryButton={{
          label: t('CompleteInfo.Button'),
          action: props.onPressCompleteKyc,
          loading: state.submitting,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {height: Dimensions.get('window').height},
});
