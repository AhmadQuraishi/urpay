// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';
import {SendMoneyToLocalBeneficiary} from './SendMoneyToLocalBeneficiary.types';
import {getUserConsumerName} from 'urpay/redux/redux.selectors';
import {ModalRoutes, PrivateRoutes} from 'src/routes/RoutesList';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {useTheme} from 'src/Theme/useTheme';
import GameContext from 'src/features/eidAlFitrGame2025/context/GameContext';
import {useExtraLivesForEdiyaGame2025} from 'src/features/eidAlFitrGame2025/hooks/useEarnExtraLivesForEdiyaGame2025';

type Props = {};
const TransactionResult = (props: Props): React.Node => {
  const {onSuccessCompleted} =
    useExtraLivesForEdiyaGame2025('TransactionResult');
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const consumerName = useSelector(getUserConsumerName);
  const multiStepContext: SendMoneyToLocalBeneficiary =
    useContext(MultiStepFlowContext);

  React.useEffect(() => {
    multiStepContext.mergeState({txnTime: new Date()});
    reFetchWalletDetails().then();
  }, []);

  const reFetchWalletDetails = async () => {
    try {
      await Util.SharedProcess.GetWalletDetails(
        multiStepContext.state.sourceWalletNumber
      );
    } catch (e) {}
  };

  const share = () => {
    multiStepContext.openShareSlider();
  };

  const goDashboard = () => {
    multiStepContext.setState(multiStepContext.LOCAL_TRANSFER_INITIAL_STATE);
    navigation.reset({
      index: 0,
      routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
    });

    onSuccessCompleted();
  };

  const initiateNewTransfer = () => {
    multiStepContext.setState(multiStepContext.LOCAL_TRANSFER_INITIAL_STATE);
  };

  const [integerPart, fractionalPart] = Util.Functions.MoneyFormat(
    multiStepContext.state.total
  ).split('.');

  return (
    <View
      {...getTestId('View.dad76efb-3aee-44bb-935a-0d22939a4c12')}
      style={{
        backgroundColor: AppStylesV2.primary,
        height: '100%',
      }}>
      {/* <PageSpace size={35} /> */}
      <SuccessScreenV2
        title={t('SuccessMsg.Title')}
        amount={multiStepContext.state.txnAmt}
        description={t('LocalTransfer.SuccessMsg.Description')}
        headerIcon={{
          icon: 'DmpResultsShare',
          action: share,
          fill: AppStylesV2.content_inverted,
          iconBgColor: 'transparent',
          size: 40,
        }}
        secondaryButton={{
          label: t('Share.Button'),
          action: share,
          // action: initiateNewTransfer,
        }}
        btn={{label: t('General.Done'), action: goDashboard}}
        screenName={ModalRoutes.TRANSFERS.SEND_MONEY_LOCAL_PROCESS}
        withBanner={true}
      />
    </View>
  );
};

export default TransactionResult;
