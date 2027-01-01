// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import SuccessContainer from '../../components/SuccessContainer/successContainer';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';
import type {SendMoneyToURPayContextType} from './sendMoneyToURPay';
import Button from '../../components/ButtonV2';

import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RatingWrapper} from '../../components/ratingWrapper/ratingWrapper';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {SurveyTemplate} from '../../api/survey.types';
import {ModalRoutes} from '../../routes/RoutesList';
import {useSurveyGetStatus} from '../survey/hooks/useSurveyGetStatus';
import {getUserConsumerFirstName} from 'urpay/redux/redux.selectors';

type Props = {};
export const SendMoneyToURPayProcessSuccess = (props: Props): React.Node => {
  const multiStepFlowContext: SendMoneyToURPayContextType =
    React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();

  const consumerFirstName = useSelector(getUserConsumerFirstName);

  const transactionDate = Util.Functions.DateTimeFormat(new Date(), true);
  const navigation = useNavigation();
  const {getStatus} = useSurveyGetStatus();

  React.useEffect(() => {
    Util.Functions.RatingPopup().then((result) => {});
  }, []);

  const share = () => {
    let message = Util.Functions.ShareTransaction({
      date: transactionDate,
      name: consumerFirstName,
      type: t('general.transactionRequestType.PAY_WALLET'),
      amount:
        Util.Functions.MoneyFormat(multiStepFlowContext.flowDetails.total) +
        ` ${t('general.currencies.sar')}`,
      reference: multiStepFlowContext.flowDetails.txnId,
    });
    Util.Functions.Share(message);
  };
  const onDone = async () => {
    navigation?.canGoBack()
      ? navigation.goBack()
      : navigation.navigate('dashboard');

    if (multiStepFlowContext?.flowDetails?.isURPay) {
      const status = await getStatus(
        {
          templateId: SurveyTemplate.CSAT_W2W,
          recordId: multiStepFlowContext.flowDetails.txnId,
        },
        true
      );

      if (status?.templateEnabled) {
        navigation.navigate(ModalRoutes.SURVEYS.SURVEY, {
          templateId: SurveyTemplate.CSAT_W2W,
          recordId: multiStepFlowContext.flowDetails.txnId,
        });
      }
    }
  };

  return (
    <View
      {...getTestId('View.43e738f2-93d9-4071-b850-93e541e7d9cc')}
      style={{
        height: '100%',
        marginHorizontal: 20,
        justifyContent: 'space-between',
      }}>
      <View
        {...getTestId('View.85a7a342-ee5c-46ba-8497-799da17108b0')}
        style={{height: '75%', justifyContent: 'center'}}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.b05c9fa3-abea-4977-befa-4d15a3fda926'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          date={transactionDate}
          en
          message={t('transfer.messages.transferDoneMsg')}
          title={
            `${Util.Functions.MoneyFormat(
              multiStepFlowContext.flowDetails.total
            )}` +
            ' ' +
            t('general.sar')
          }
        />
      </View>
      <View
        {...getTestId('View.49114b78-1612-471c-9bd5-bdcd0b215687')}
        style={{paddingBottom: 30}}>
        <Button
          label={t('general.share')}
          action={share}
          type={'primary'}
          containerStyle={{marginTop: 20}}
        />
        <Button
          label={t('general.done')}
          action={onDone}
          type={'tertiary'}
          containerStyle={{marginTop: 20}}
        />
        <RatingWrapper
          {...getTestId('RatingWrapper.955b6259-f568-4c6c-8b27-117d5bab477c')}
          functionId={Util.Constants.FUNCTION_ID.WALLET_TO_WALLET_SUCCESS}
        />
      </View>
    </View>
  );
};
