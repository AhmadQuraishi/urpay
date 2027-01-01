// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback, useEffect, useState} from 'react';
import {Dimensions, Keyboard, View} from 'react-native';
import {useSelector} from 'react-redux';
import API from '../../api';
import {CircleIconView} from '../../components/CircleIconView';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import Text from '../../components/Text';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';

import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';
import {Util} from 'urpay/utils';
import LabelValue from '../../components/LabelValue/labelValue';
import {useTranslation} from 'react-i18next';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Button from '../../components/ButtonV2';
import {CheckBox} from '../../components/Checkbox';
import {SendMoneyToInternationalBeneficiaryTermsAndCon} from './sendMoneyToInternationalBeneficiaryTermsAndCon';
import {useNavigation} from '@react-navigation/core';
import PageContainer from '../../components/PageContainer';
import {useReferralCode} from '../rewards/hooks/useReferralCode';
import {
  getUserConsumerId,
  getUserOccupation,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import PromoCode from '../transfer/component/promocode';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToInternationalBeneficiaryProcessConfirmation = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const userConsumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const occupation = useSelector(getUserOccupation);

  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [accept, setAccept] = React.useState(false);
  const tacModalRef = React.useRef<any>('');
  const [checkingPromoCode, setCheckingPromoCode] =
    React.useState<boolean>(false);
  const {referralCode} = useReferralCode();

  const goBack = () => {
    navigation.goBack();
  };

  const onConfirm = async () => {
    multiStepContext.setActiveStep(4);
  };

  const onSubmit = (data) => {
    return true;
  };

  const validatePromoCode = useCallback(
    async (code) => {
      setCheckingPromoCode(true);
      const isReferralCode = code.startsWith('UR-');
      if (isReferralCode && code.trim() === referralCode?.trim()) {
        return Promise.reject('SELF');
      }
      const referralOrPromoCodeKey = isReferralCode
        ? 'referralCode'
        : 'promoCode';
      try {
        if (multiStepContext.values.transferOption === 'MoneyGram') {
          API.setHeaderData({
            xAmlSecurityToken: multiStepContext.values.xAmlSecurityToken,
          });
          const response =
            await API.API_Calls.MoneyGram.validateMoneyGramTransfer({
              beneficiaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              sourceWalletNumber: userWallets[0].id,
              sourceConsumerId: userConsumerId,
              deliveryOption:
                multiStepContext.values.beneficiaryDetails?.moneyGram
                  ?.deliveryOption,
              sendAmount: parseFloat(
                multiStepContext.values.fromSAR === true
                  ? multiStepContext.values.amount
                  : multiStepContext.values.convertedAmount
              ),
              sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
              ...(code?.length > 0 ? {[referralOrPromoCodeKey]: code} : {}),
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
              receiveCountry:
                multiStepContext.values.beneficiaryDetails?.countryCode,
              receiveCurrency:
                multiStepContext.values.beneficiaryDetails?.receiverCurrency,
              receiverFirstName:
                multiStepContext.values.beneficiaryDetails?.firstName,
              receiverLastName:
                multiStepContext.values.beneficiaryDetails?.lastName,
              receiverPhoneCountryCode:
                multiStepContext.values.beneficiaryDetails
                  ?.receiverPhoneCountryCode,
              receiverPhoneNumber:
                multiStepContext.values.beneficiaryDetails?.mobile,
              purposeOfTransaction:
                multiStepContext.values.values.purposeOfTransfer,
              accountNumber:
                multiStepContext.values.beneficiaryDetails?.moneyGram?.iban,
              receiveAgentID:
                multiStepContext.values.beneficiaryDetails?.moneyGram?.agentId,
              senderOccupation: occupation,
              amlTransactionCheckId:
                multiStepContext.values.amlTransactionCheckId,
              receiverRelationship:
                multiStepContext.values.beneficiaryDetails?.relationship,
              sendAmountIncludingFees:
                multiStepContext.values.values.includeFees === true ? 'Y' : 'N',
              receiverDynamicFields: {
                keyValuePair:
                  multiStepContext.values.beneficiaryDetails?.moneyGram?.dynamicFields?.map(
                    (x) => {
                      if (x.BANKNAME) {
                        const bankName = x.BANKNAME.split('-')[0];
                        return {BANKNAME: bankName};
                      } else {
                        return x;
                      }
                    }
                  ),
              },
            });

          setCheckingPromoCode(false);
          if (response?.withError === true) {
            return Promise.reject('INVALID');
          }

          API.setHeaderData({
            moneygramSignature: response.body.token,
            //clear aml security token
            xAmlSecurityToken: undefined,
          });

          multiStepContext.setFormValues({
            validateResponse: {
              txnAmt: response.body.feeInfo.validReceiveAmount
                ? response.body.feeInfo.validReceiveAmount
                : response.body.feeInfo.receiveAmounts.totalReceiveAmount,
              txnCurrency: response.body.feeInfo.validReceiveCurrency
                ? response.body.feeInfo.validReceiveCurrency
                : response.body.feeInfo.receiveAmounts.payoutCurrency,
              vatAmt: response.body.feeInfo.totalVatAmount,
              feeAmt: response.body.feeInfo.sendAmounts.totalSendFees,
              total: response.body.feeInfo.sendAmounts.totalAmountToCollect,
              discount: response.body.feeInfo.sendAmounts.totalDiscountAmount,
              sendAmt: response.body.feeInfo.sendAmounts.sendAmount,
              moneyGramBodyDetails: response.body.executeBody,
              estimatedAmount:
                response.body.feeInfo.estimatedReceiveAmount !== undefined,
            },
            OTP_Details: {
              purpose:
                Util.Constants.OTP_GENERATION_PURPOSE
                  .INTERNATIONAL_BENEFICIARY_TRANSFER,
              params: {
                mgiTransactionSessionID: response.body.mgiTransactionSessionID,
                amlTransactionCheckId: response.body.amlId,
                AMOUNT: parseFloat(
                  response.body.feeInfo.sendAmounts.sendAmount
                ).toString(),
              },
            },
            resultData: {
              sendAmt: response.body.feeInfo.sendAmounts.sendAmount,
              receivedAmt: response.body.feeInfo.validReceiveAmount
                ? response.body.feeInfo.validReceiveAmount
                : response.body.feeInfo.receiveAmounts.totalReceiveAmount,
              receivedCurrency: response.body.feeInfo.validReceiveCurrency
                ? response.body.feeInfo.validReceiveCurrency
                : response.body.feeInfo.receiveAmounts.payoutCurrency,
            },
            executeData: {
              ...response.body,
            },
            confirmationData: [
              {
                label: t('beneficiaries.internationalCreation.deliveryOption'),
                value: Util.Functions.GetDeliveryOptionLabelValue(
                  multiStepContext.values.beneficiaryDetails?.countryCode,
                  multiStepContext.values.beneficiaryDetails.moneyGram
                    ?.deliveryOption,
                  'MoneyGram'
                ),
              },
              {
                label: 'line',
                value: '',
              },
              ...(multiStepContext.values.beneficiaryDetails.moneyGram
                .deliveryOption === 'BANK_DEPOSIT'
                ? [
                    {
                      label: t('beneficiaries.iban'),
                      value:
                        multiStepContext.values.beneficiaryDetails?.moneyGram
                          ?.iban,
                    },
                    {
                      label: 'line',
                      value: '',
                    },
                  ]
                : []),
              {
                label: t('transactions.receivedAmount'),
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.validReceiveAmount
                    ? response.body.feeInfo.validReceiveAmount
                    : response.body.feeInfo.receiveAmounts.totalReceiveAmount
                ),
                currency: response.body.feeInfo.validReceiveCurrency
                  ? response.body.feeInfo.validReceiveCurrency
                  : response.body.feeInfo.receiveAmounts.payoutCurrency,
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transactions.transferAmount'),
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.sendAmounts.sendAmount
                ),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label:
                  t('transfer.fee') +
                  (response.body.feeInfo.sendAmounts.totalDiscountAmount > 0
                    ? ' (' + t('transfer.afterDiscount') + ')'
                    : ''),
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.sendAmounts.totalSendFees
                ),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label:
                  t('transfer.vat') +
                  (response.body.feeInfo.sendAmounts.totalDiscountAmount > 0
                    ? ' (' + t('transfer.afterDiscount') + ')'
                    : ''),
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.totalVatAmount
                ),
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
              {
                label: t('transfer.total'),
                keyColor: AppStylesV2.content_heading,
                value: Util.Functions.MoneyFormat(
                  response.body.feeInfo.sendAmounts.totalAmountToCollect
                ),
                bold: true,
                currency: t('general.sar'),
                type: 'amount',
              },
              {
                label: 'line',
                value: '',
              },
            ],
            transferParameters: {
              mgiTransactionSessionID: response.body.mgiTransactionSessionID,
              amlTransactionCheckId: response.body.amlId,
            },
          });

          if (
            code &&
            !isReferralCode &&
            response.body.feeInfo.sendAmounts.totalDiscountAmount <= 0
          ) {
            return Promise.reject('INVALID');
          }
          return Promise.resolve(
            response.body.feeInfo.sendAmounts.totalDiscountAmount
          );
        } else if (multiStepContext.values.transferOption === 'H2H') {
          //set AML security token header
          API.setHeaderData({
            xAmlSecurityToken: multiStepContext.values.xAmlSecurityToken,
          });

          const response =
            await API.API_Calls.TahweelAlrajhi.validateH2HTransfer({
              ...(code?.length > 0 && referralOrPromoCodeKey === 'referralCode'
                ? {[referralOrPromoCodeKey]: code}
                : {}),
              amlTransactionCheckId:
                multiStepContext.values.amlTransactionCheckId,
              sourceAmount: {
                currency: Util.Constants.CURRENCIES_LIST.SAR,
                value: Number(
                  multiStepContext.values.fromSAR === true
                    ? multiStepContext.values.amount
                    : multiStepContext.values.convertedAmount
                ),
              },
              targetAmount: {
                currency:
                  multiStepContext.values.beneficiaryDetails?.receiverCurrency,
                value: Number(
                  multiStepContext.values.fromSAR === true
                    ? multiStepContext.values.convertedAmount
                    : multiStepContext.values.amount
                ),
              },
              // sendAmountIncludingFees:
              //   values.includeFees === 'true' ? true : false,
              sourceWalletNumber: userWallets[0].id,
              transactionRequestType:
                multiStepContext.values.beneficiaryDetails?.hostToHost
                  ?.transactionRequestType,
              targetBeneficiaryId:
                multiStepContext.values.beneficiaryDetails?.beneficiaryId,
              purposeOfTransfer: multiStepContext.values.purposeOfTransfer,
              targetCountry:
                multiStepContext.values.beneficiaryDetails?.countryCode,
              sourceConsumerId: userConsumerId,
            });
          setCheckingPromoCode(false);
          if (response?.withError === true) {
            return Promise.reject('INVALID');
          }
          API.setHeaderData({
            moneygramSignature: response.token,
            //clear aml security token
            xAmlSecurityToken: undefined,
          });
          multiStepContext.setFormValues({
            validateResponse: response.body,
          });
          return Promise.resolve(0);
        }
      } catch (e) {
        console.error('validateH2HTransfer', e);
        return Promise.resolve(0);
      }
    },
    [referralCode]
  );

  const [keyboardData, setKeyboardData] = useState(null);

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardData({
        keyboardHeight: e.endCoordinates.height - 150,
        normalHeight: Dimensions.get('window').height,
        shortHeight: Dimensions.get('window').height - e.endCoordinates.height,
      });
    });
    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardData(null);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <PageContainer
      {...getTestId('PageContainer.c44dd837-9372-400c-95d0-06e511aac213')}
      withPadding={true}
      withScroll={true}
      withBottomPadding={true}
      bgColor={AppStylesV2.background_light}
      style={{
        paddingHorizontal: 30,
        paddingBottom: keyboardData ? keyboardData.keyboardHeight + 20 : 0,
      }}>
      <View
        {...getTestId('View.9a4fd52e-a0fb-482e-b86c-0d305c926966')}
        style={{
          flex: 1,
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 30,
        }}>
        <CircleIconView
          {...getTestId('CircleIconView.39d361ff-7792-4863-b6ff-4f26ef7e4e4d')}
          type={props.img ? 'img' : 'text'}
          icon={
            props.img
              ? {name: props.img}
              : {color: AppStylesV2.content_inverted}
          }
          size={70}
          bg={Util.Functions.GetNameBgColor(
            multiStepContext.values.beneficiaryDetails?.accountHolderName
          )}
          label={multiStepContext.values.beneficiaryDetails?.accountHolderName}
        />
        <Text
          {...getTestId('Text.953ab6e6-3831-492d-91a9-e1b71d8dec4b')}
          weight={'regular'}
          size={8}
          color={AppStylesV2.content_heading}>
          {multiStepContext.values.beneficiaryDetails?.accountHolderName?.trim()}
        </Text>
        <Text
          {...getTestId('Text.51b7f171-4d24-4d30-a580-ee6cbd4eb483')}
          weight={'regular'}
          size={3}
          color={AppStylesV2.content_paragraph}>
          {t(`beneficiaries.${multiStepContext.values.transferOption}`)}
          {' - '}
          {Util.Functions.GetDeliveryOptionLabelValue(
            multiStepContext.values.beneficiaryDetails?.countryCode,
            multiStepContext.values.deliveryOption,
            multiStepContext.values.transferOption
          )}
        </Text>
      </View>
      <View {...getTestId('View.1064191a-c5f3-480c-892d-5d906b16a780')}>
        {multiStepContext.values.validateResponse?.moneyGramBodyDetails ? (
          <View
            {...getTestId('View.af5475d1-86a0-4613-85e7-aa2f4d357edd')}
            style={{
              justifyContent: 'center',
              display: 'flex',
              flex: 1,
              alignItems: 'center',
              marginTop: 5,
            }}>
            <View
              {...getTestId('View.b20b5828-9cfd-4ac5-a5d8-377a6725b16d')}
              style={{
                borderWidth: 1,
                borderRadius: 10,
                borderColor: AppStylesV2.border_default,
                padding: 5,
                justifyContent: 'center',
                display: 'flex',
                flex: 1,
                alignItems: 'center',
                alignSelf: 'center',
              }}>
              {multiStepContext.values.validateResponse?.estimatedAmount ===
              true ? (
                <Text
                  {...getTestId('Text.c895e1b5-eb02-4b68-b997-7e417928865d')}
                  size={4}
                  weight={'regular'}
                  style={{textAlign: 'center'}}
                  color={AppStylesV2.content_paragraph}>
                  {t('beneficiaries.messages.7')} ≈{' '}
                  {
                    multiStepContext.values.validateResponse
                      ?.moneyGramBodyDetails.feeInfo.estimatedReceiveAmount
                  }{' '}
                  {
                    multiStepContext.values.validateResponse
                      ?.moneyGramBodyDetails.feeInfo.estimatedReceiveCurrency
                  }
                  {'\n\n'}
                  <Text
                    {...getTestId('Text.9a08908e-6112-4199-b6dd-ff4bff3ecd4a')}
                    size={4}
                    weight={'bold'}
                    style={{textAlign: 'center'}}
                    color={AppStylesV2.content_paragraph}>
                    {t('beneficiaries.exchangeRate')}
                  </Text>
                  {'\n'}
                  1.00 {t('general.sar')} ={' '}
                  {
                    multiStepContext.values.validateResponse
                      ?.moneyGramBodyDetails.feeInfo.estimatedExchangeRate
                  }{' '}
                  {
                    multiStepContext.values.validateResponse
                      ?.moneyGramBodyDetails.feeInfo.estimatedReceiveCurrency
                  }
                </Text>
              ) : (
                <Text
                  {...getTestId('Text.7c0f05be-486d-4846-8078-a6f78f7e21a4')}
                  size={4}
                  weight={'regular'}
                  style={{textAlign: 'center'}}
                  color={AppStylesV2.content_paragraph}>
                  1.00 {t('general.sar')} ={' '}
                  {
                    multiStepContext.values.validateResponse
                      ?.moneyGramBodyDetails.feeInfo.exchangeRateApplied
                  }{' '}
                  {
                    multiStepContext.values.validateResponse
                      ?.moneyGramBodyDetails.feeInfo.receiveAmounts
                      .payoutCurrency
                  }
                </Text>
              )}
              {multiStepContext.values.validateResponse?.moneyGramBodyDetails
                ?.feeInfo?.receiveAmounts?.totalReceiveTaxes > 0 && (
                <>
                  <Text
                    {...getTestId('Text.875b4a79-46ac-4168-845d-00d005ee7fc3')}
                    size={4}
                    weight={'bold'}
                    style={{textAlign: 'center', marginTop: 10}}>
                    {t('beneficiaries.messages.8')}
                  </Text>
                  <Text
                    {...getTestId('Text.55c58947-6e90-402a-978b-9982634ec739')}
                    size={4}
                    weight={'regular'}
                    style={{textAlign: 'center'}}>
                    {
                      multiStepContext.values.validateResponse
                        ?.moneyGramBodyDetails.feeInfo.receiveAmounts
                        .totalReceiveTaxes
                    }{' '}
                    {
                      multiStepContext.values.validateResponse
                        ?.moneyGramBodyDetails.feeInfo.receiveAmounts
                        .payoutCurrency
                    }
                  </Text>
                </>
              )}
              {multiStepContext.values.validateResponse?.moneyGramBodyDetails
                .feeInfo.receiveAmounts.totalReceiveFees > 0 && (
                <>
                  <Text
                    {...getTestId('Text.f6a6b817-3acf-43f7-8e94-5c1335d0feca')}
                    size={4}
                    weight={'bold'}
                    style={{textAlign: 'center', marginTop: 10}}>
                    {t('beneficiaries.messages.9')}
                  </Text>
                  <Text
                    {...getTestId('Text.75726b9a-e5f2-4a0c-a77c-bd86585185ba')}
                    size={4}
                    weight={'regular'}
                    style={{textAlign: 'center'}}>
                    {
                      multiStepContext.values.validateResponse
                        ?.moneyGramBodyDetails.feeInfo.receiveAmounts
                        .totalReceiveFees
                    }{' '}
                    {
                      multiStepContext.values.validateResponse
                        ?.moneyGramBodyDetails.feeInfo.receiveAmounts
                        .payoutCurrency
                    }
                  </Text>
                </>
              )}
            </View>
          </View>
        ) : null}
      </View>
      <View
        {...getTestId('View.8646d991-06fb-478f-bf44-f14d2464992a')}
        style={{marginTop: 15}}>
        <LabelValue
          data={multiStepContext.values.confirmationData}
          withDiscount={true}
        />
      </View>
      {multiStepContext.values.transferOption === 'MoneyGram' ? (
        <Form
          {...getTestId('Form.ac213d6e-7b46-45ec-a1a9-d454bc9ee29b')}
          initialValues={{
            Promocode: '',
          }}
          enableReinitialize={true}
          validateSchema={Util.FormValidations.promoCode}
          onSubmit={onSubmit}>
          {({handleSubmit, setFieldValue}) => (
            <FormBody
              {...getTestId('FormBody.0b6d07dd-c7f3-4efc-a28c-782377a70147')}
              handleKeyboard={false}
              withScroll={false}>
              <PromoCode
                {...getTestId('PromoCode.368fe56d-ae73-498a-949d-5df7e6ca3f3f')}
                onSubmit={handleSubmit}
                setFieldValue={setFieldValue}
                validatePromoCode={validatePromoCode}
              />
            </FormBody>
          )}
        </Form>
      ) : null}
      <View
        {...getTestId('View.c9453cbb-eaee-4e57-8fe2-d0c08e3d7dc4')}
        style={{flexDirection: 'row', marginTop: 20}}>
        <CheckBox
          isActive={accept}
          onClick={() => setAccept(!accept)}
          style={{borderRadius: 0}}
          id={{}}
          color={AppStylesV2.border_default}
        />
        <View
          {...getTestId('View.32b2afd4-163e-462d-8f1d-b5f4fc622a9f')}
          style={{flexDirection: 'row', alignContent: 'center'}}>
          <Text
            {...getTestId('Text.393af240-de0a-4f2a-ba0e-3e9c99f3db43')}
            size={4}
            weight={'light'}
            color={AppStylesV2.content_heading}
            style={{marginLeft: 10}}>
            {t('beneficiaries.messages.clickTerms')}
            <Text
              {...getTestId('Text.13c6d7c6-8dfd-4318-96bc-f2890ebb6c71')}
              size={4}
              weight={'bold'}
              onPress={() => tacModalRef.current.open()}
              color={AppStylesV2.secondary_yellow}>
              {t('beneficiaries.messages.thisDisclaimer')}
            </Text>
            {/*</TouchableOpacity>*/}
          </Text>
        </View>
      </View>
      <View
        {...getTestId('View.1e2e479c-6c2f-4465-a0f7-3b3e205521db')}
        style={{marginVertical: 15}}>
        <ConfirmSlider
          {...getTestId('ConfirmSlider.6422b546-d436-4cd7-9e09-8026235b5da6')}
          onConfirm={onConfirm}
          isDisabled={checkingPromoCode || !accept}
        />
      </View>
      <SendMoneyToInternationalBeneficiaryTermsAndCon
        {...getTestId(
          'SendMoneyToInternationalBeneficiaryTermsAndCon.ee9a0008-93d1-489d-9fa4-e56d695726ac'
        )}
        ref={tacModalRef}
        setAccept={setAccept}
      />
    </PageContainer>
  );
};
