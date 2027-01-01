
import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useEffect, useRef, useState} from 'react';
import {KeyboardAvoidingView, Platform, StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useRoute} from '@react-navigation/core';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useTranslation} from 'react-i18next';
import EnterAmountComponent from '../../component/EnterAmountComponent';

import PageContainer from '../../../../components/PageContainer';
import {AppHeader} from '../../../../components/AppHeaderV2';

import type {WalletToWalletMultiStepType} from '../WalletToWallet.types';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import Button from '../../../../components/ButtonV2';
import {SuggestedAmounts} from '../../../../components/suggestedAmounts';
import Text from '../../../../components/TextV2';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserAvailableBalance, getUserWallets} from 'urpay/redux/redux.selectors';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

export const W2WTransferAmount = () => {

  const {AppStylesV2} = useTheme()
  const styles = useStyle(style)
  const {t} = useTranslation();
  const route = useRoute();
  const multiStepContext: WalletToWalletMultiStepType =
    useContext(MultiStepFlowContext);
  const userWallets = useSelector(getUserWallets);
  const userAvailableBalance = useSelector(getUserAvailableBalance);

  const dispatch = useDispatch();
  const [amount, setAmount] = useState(
    multiStepContext.state.amount?.toFixed(2) ?? '',
  );
  const [loading, setLoading] = useState(false);
  const textInputRef = useRef();


  const checkRemainingAmount = async () => {
    return userAvailableBalance;
    /* let unitedInfo = {};
     const tierLimits =
       reduxState.UserDetails.tierDetails.allowedTransactionRequestTypes;
     const txnLimitDetails = _.find(tierLimits, {
       transactionRequestTypeCode: 'PAY_WALLET',
     });
     if (txnLimitDetails !== undefined) {
       const response = await API.API_Calls.ConsumerMng.getWalletConsumedLimit(
         {
           walletId: reduxState.UserDetails.wallets[0].id,
           transactionId: txnLimitDetails.transactionRequestTypeId,
         },
       );

       if (response.withError === false) {
         const groupDetails = _.find(
           reduxState.UserDetails.tierDetails.allowedTransactionGroups,
           {transactionGroupId: response.body[0].transactionGroupId},
         );

         unitedInfo.groupDetails = groupDetails || {};
         unitedInfo.txnLimitDetails = txnLimitDetails || {};
         unitedInfo.limits = response.body[0] || 0;

         return parseFloat(unitedInfo?.groupDetails?.outgoingMonthlyLimit) - parseFloat(unitedInfo?.limits?.outgoingMonthlyConsumption);

       }
     }*/
  };



  return (
    <SafeAreaView
{...getTestId('SafeAreaView.ae6e2226-33a0-4fd7-ab6f-c201b4e63616')}
 style={styles.safeAreaView}>
      <AppHeader disableSafeArea 
        statusBarStyle={'dark-content'}
        bgColor={AppStylesV2.background_default}
        headerText={
          multiStepContext.state.editTransfer
            ? t('W2W.PurposeEdit.Header')
            : !multiStepContext.selectedContact.fullName
              ? t('W2W.UnsavedNumber.Header')
              : multiStepContext.selectedContact.isURPay
                ? t('W2W.Amount.Header')
                : t('W2W.NonUrpay.Header')
        }
        leftIcon={
          route.params?.contact
            ? undefined
            : {
              icon: 'ArrowLeft',
              fill: AppStylesV2.primary,
              action: multiStepContext.back,
            }
        }
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: multiStepContext.cross,
          },
        ]}
      />
      <PageContainer

{...getTestId('PageContainer.6fd59aaf-402b-4ac0-924e-c944ecb7f8bc')}
        bgColor={AppStylesV2.background_default}
        withBottomPadding={false}>
        <View
{...getTestId('View.d64ac1f2-cf79-42e5-9f42-3c44be49ce9b')}
 style={{alignItems: 'center', flex: 1}}>
          <Text

{...getTestId('Text.c4b9bf88-984b-4e94-a192-102de0b3714e')}
            color={AppStylesV2.content_paragraph}
            size={'12'}
            weight={'light'}
            style={{marginBottom: 8, marginTop: 24}}>
            {t('W2W.Amount.Title')}
          </Text>
          <EnterAmountComponent
            ref={textInputRef}
            style={{marginBottom: 24}}
            isSar={true}
            currency={t('general.sar')}
            setAmount={setAmount}
          />
        </View>
      </PageContainer>
      <KeyboardAvoidingView

{...getTestId('KeyboardAvoidingView.bbc60267-e11f-48b0-ab39-cf65242ac297')}
        behavior={'padding'}
        keyboardVerticalOffset={Platform.select({
          ios: 0,
          android: 36,
        })}
        style={{
          width: '100%',
          alignItems: 'center',
          flex: 0,
          backgroundColor: AppStylesV2.background_default,
        }}>
        <Button
          label={
            multiStepContext.state.editTransfer
              ? t('Save.Button')
              : t('General.Next')
          }
          loading={loading}
          action={async () => {
            try {
              setLoading(true);
              const remainingAmount = await checkRemainingAmount();
              if (remainingAmount < Number(amount)) {
                multiStepContext.openRemainingBalanceModal(remainingAmount);
              } else {
                if (multiStepContext.selectedContact.isURPay) {
                  const response =
                    await API.API_Calls.Transfers.walletToMobileValidation({
                      amt: Number(amount),
                      currency: 'SAR',
                      paymentType:
                      Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                      sourceWalletNum: userWallets[0].id,
                      targetMobileNum: multiStepContext.selectedContact.mobile,
                    });

                  if (response.withError === true) {
                    dispatch(
                      SetToast(
                        API.getErrorMessage(response.errorCode),
                        'danger',
                      ),
                    );
                    return;
                  }
                }

                multiStepContext.mergeState({
                  activeStep: multiStepContext.state.editTransfer ? 4 : 3,
                  amount: Number(amount),
                });
                // setTimeout(() => multiStepContext.mergeState({ activeStep: 3 }), 1000);
              }
            } catch (e) {
              dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            } finally {
              setLoading(false);
            }
          }}
          disabled={!amount || Number(amount) <= 0 || isNaN(Number(amount))}
          containerStyle={{width: '90%'}}
        />
        <View
{...getTestId('View.672e9305-1c79-4683-93cc-37062779ff6d')}
 style={{marginVertical: 20}}>
          <SuggestedAmounts

{...getTestId('SuggestedAmounts.aac53c4b-3b6d-44c4-84a4-55e60cf7d9d2')}
            amount={['20', '50', '100', '200']}
            setAmount={(val) => textInputRef.current?.setAmount(val)}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const style = AppStylesV2 => StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: AppStylesV2.background_default,
  },
});
