// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import SuccessContainer from '../../components/SuccessContainer/successContainer';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';
import Button from '../../components/ButtonV2';
import {useNavigation} from '@react-navigation/core';
import type {SendMoneyToInternationalBeneficiaryCreateNewContextType} from './sendMoneyToInternationalBeneficiaryCreateNew';
import {Util} from 'urpay/utils';

import {useSelector} from 'react-redux';
import {RatingWrapper} from '../../components/ratingWrapper/ratingWrapper';
import {getUserConsumerName, getUserWallets} from 'urpay/redux/redux.selectors';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

type Props = {};
export const SendMoneyToLocalBeneficiaryProcessResult = (
  props: Props
): React.Node => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  const userWallets = useSelector(getUserWallets);
  const consumerName = useSelector(getUserConsumerName);

  const transactionDate = Util.Functions.DateTimeFormat(new Date(), true);
  const multiStepContext: SendMoneyToInternationalBeneficiaryCreateNewContextType =
    React.useContext(MultiStepFlowContext);

  React.useEffect(() => {
    reFetchWalletDetails().then();
  }, []);
  const reFetchWalletDetails = async () => {
    try {
      await Util.SharedProcess.GetWalletDetails(userWallets[0].id);
    } catch (e) {}
  };
  const makeAnotherTransfer = () => {
    navigation.goBack();
  };
  const share = () => {
    let message = Util.Functions.ShareTransaction({
      date: transactionDate,
      name: consumerName,
      type: t('general.transactionRequestType.LOCAL_ACCOUNT'),
      amount:
        multiStepContext.confirmationData.txnAmt +
        multiStepContext.confirmationData.txnCurrency,
      reference: multiStepContext.txnId,
    });
    Util.Functions.Share(message);
  };

  const goDashboard = () => {
    navigation.navigate('dashboard');
  };
  return (
    <View {...getTestId('View.638eeba1-d4fb-42e2-9e2c-32e679fd6de8')}>
      <SuccessContainer
        {...getTestId('SuccessContainer.a24e398e-f0e1-41f3-8cee-8b7232916f2e')}
        date={transactionDate}
        message={`${t('transfer.messages.7', {
          amount: parseFloat(multiStepContext.confirmationData.txnAmt) || 'xxx',
        })}\n${t('transfer.messages.6')}\n ${multiStepContext.txnId}`}>
        <>
          <Button
            label={t('beneficiaries.share')}
            action={share}
            type={'secondary'}
            style={{marginVertical: 20, width: getScreenWidth(80)}}
          />
          <Button
            label={t('general.done')}
            action={goDashboard}
            type={'primary'}
            style={{marginTop: 20, width: getScreenWidth(80)}}
          />
        </>
      </SuccessContainer>

      {/*<Button*/}
      {/*  label={t('beneficiaries.messages.13')}*/}
      {/*  action={makeAnotherTransfer}*/}
      {/*  type={'primary'}*/}
      {/*  style={{marginTop: 5}}*/}
      {/*/>*/}
      <RatingWrapper
        functionId={Util.Constants.FUNCTION_ID.LOCAL_TRANSFER_SUCCESS}
      />
    </View>
  );
};
