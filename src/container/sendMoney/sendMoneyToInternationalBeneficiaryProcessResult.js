// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import Clipboard from '@react-native-clipboard/clipboard';

import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';
import Button from '../../components/ButtonV2';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import LabelValue from '../../components/LabelValue/labelValue';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {RatingWrapper} from '../../components/ratingWrapper/ratingWrapper';
import PageContainer from '../../components/PageContainer';

import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserConsumerName} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToInternationalBeneficiaryProcessResult = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const consumerName = useSelector(getUserConsumerName);

  const navigation = useNavigation();
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const transactionDate = Util.Functions.DateTimeFormat(new Date(), true);
  const dispatch = useDispatch();

  const share = () => {
    let message = Util.Functions.ShareTransaction({
      date: transactionDate,
      name: consumerName,
      type: getTransactionType(),
      amount:
        multiStepContext.values.resultData?.receivedAmt +
        multiStepContext.values.resultData?.receivedCurrency,
      reference: multiStepContext.values.resultData?.referenceNumber,
      message:
        multiStepContext.values.beneficiaryDetails.moneyGram.deliveryOption ===
        'WILL_CALL'
          ? t('beneficiaries.messages.MGLocations')
          : '',
    });
    Util.Functions.Share(message);
  };

  const getTransactionType = () => {
    if (multiStepContext.values.transferOption === 'MoneyGram') {
      return t('general.transactionRequestType.PAY_MONEY_GRAM');
    }
    if (multiStepContext.values.transferOption === 'H2H') {
      return t('general.transactionRequestType.TAHEEL_ALRAJHI');
    }
  };

  const goDashboard = () => {
    // if (multiStepContext.values?.fromCurrency !== 'SAR'){
    //     const openRewardsModal = multiStepContext.values?.rewardTier === 'WhiteCollar' || multiStepContext.values?.rewardTier === 'BlueCollar'
    // }
    // else
    multiStepContext?.closeModal?.();
  };

  function copyItem() {
    Clipboard.setString(multiStepContext.values.resultData?.referenceNumber);
    dispatch(SetToast(t('transfer.messages.10'), 'success'));
  }

  const renderTransactionID = () => {
    return (
      <View
        {...getTestId('View.ab8c34df-c0ab-4a1d-aeef-23423c51d429')}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <Text
          {...getTestId('Text.b1f3b07d-06d0-4fa8-927a-e82c47a92642')}
          color={props.valueColor}
          size={5}>
          {multiStepContext.values.resultData?.referenceNumber}
        </Text>
        <PageSpace
          {...getTestId('PageSpace.05325f58-1fc2-4bf9-8c46-342fb63cda47')}
          isHorizontal={true}
        />
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.5330c5c4-a8e3-48b6-9822-55c23d16d120'
          )}
          onPress={copyItem}>
          <Icon
            {...getTestId('Icon.9b3b83b6-771b-4edd-ae58-f7954280d97c')}
            name={'Copy'}
            width={20}
            height={20}
            fill={AppStylesV2.secondary_yellow}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.d9f70577-8b03-4867-80f1-c89dad5d3460')}
      withPadding={true}
      withScroll={true}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_light}
      style={{
        flex: 1,
        justifyContent: 'space-between',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: 30,
        paddingHorizontal: 16,
      }}>
      <View {...getTestId('View.ec44c68a-301b-4f76-9892-f29f2b6799ef')}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.84bf4f43-d62a-4f92-bdb0-f1638b159ca3'
          )}
          style={{paddingTop: 0, marginTop: 0}}
          date={transactionDate}
          message={t('transfer.messages.9')}
          title={t('transfer.thanks')}
        />
      </View>
      <View {...getTestId('View.5ed9a9b9-211d-4069-bdcb-a491bc4102aa')}>
        <LabelValue
          data={[
            {
              label: t('transactions.referenceNumber'),
              value: renderTransactionID,
            },
            {
              label: 'line',
              value: '',
            },
            // TODO: check what will replace this after unified
            {
              label: t('beneficiaries.serviceProvider'),
              value: t(
                `beneficiaries.${multiStepContext.values.transferOption}`
              ),
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('beneficiaries.name'),
              value:
                multiStepContext.values.beneficiaryDetails?.accountHolderName,
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('transactions.transferAmount'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.values.resultData?.sendAmt
              ),
              currency: t('general.sar'),
              type: 'amount',
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('transactions.receivedAmount'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.values.resultData?.receivedAmt
              ),
              currency: multiStepContext.values.resultData?.receivedCurrency,
              type: 'amount',
            },
            multiStepContext.values.resultData?.estimatedDeliveryDate
              ? [
                  {
                    label: 'line',
                    value: '',
                  },
                  {
                    label: t('transactions.estimatedDeliveryDate'),
                    value:
                      multiStepContext.values.resultData.estimatedDeliveryDate,
                  },
                ]
              : [],
          ]}
        />
      </View>
      <View
        {...getTestId('View.6552966b-5d6b-4afd-ac12-a460888a6851')}
        style={{width: '100%'}}>
        <Button
          label={t('general.done')}
          action={goDashboard}
          type={'primary'}
        />
        <PageSpace
          {...getTestId('PageSpace.944037c5-49a0-412f-a695-29c0924a81b6')}
        />
        <Button
          label={t('beneficiaries.messages.40')}
          action={share}
          type={'tertiary'}
        />
      </View>
      <RatingWrapper
        {...getTestId('RatingWrapper.efbf2062-384e-4e2c-9770-68463c1344ca')}
        functionId={Util.Constants.FUNCTION_ID.INTERNATIONAL_TRANSFER_SUCCESS}
      />
    </PageContainer>
  );
};
