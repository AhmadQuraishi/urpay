//@flow
import getTestId from 'urpay/utils/getTestId';
import React, {useRef} from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Field} from 'formik';
import i18n from 'i18next';
import _ from 'lodash';

import InputField from '../../components/inputFields/TextInputField';
import Text from '../../components/Text';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import FormBody from '../../components/FormBody';
import {Form} from '../../components/Form';
import {CircleIconView} from '../../components/CircleIconView';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SendMoneyToLocalBeneficiaryProcessContextType} from './sendMoneyToLocalBeneficiaryProcess';
import {CheckBox} from '../../components/Checkbox';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserAllowedTransactionGroups,
  getUserAllowedTransactionRequestTypes,
  getUserAvailableBalance,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import InsufficientBalanceModal from '../../components/InsufficientBalanceModal';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const SendMoneyToLocalBeneficiaryProcessEnterAmount = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToLocalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);

  const allowedTransactionRequestTypes = useSelector(
    getUserAllowedTransactionRequestTypes
  );
  const userWallets = useSelector(getUserWallets);
  const allowedTransactionGroups = useSelector(getUserAllowedTransactionGroups);
  const availableBalance = useSelector(getUserAvailableBalance);

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [limits, setLimits] = React.useState(null);
  const [includeFees, SetIncludeFees] = React.useState(false);
  const [totalAmount, setTotalAmount] = React.useState(null);
  const modalRef = useRef();

  React.useEffect(() => {
    fetchLimits().then();
  }, []);
  const mandatoryValidation = (value) => {
    if (!value || !value?.trim()) {
      return t('general.messages.mandatoryField');
    }
  };
  const fetchLimits = async () => {
    try {
      let unitedInfo = {};
      const tierLimits = allowedTransactionRequestTypes;
      const txnLimitDetails = _.find(tierLimits, {
        transactionRequestTypeCode: 'COUT_BANK',
      });
      if (txnLimitDetails !== undefined) {
        const response = await API.API_Calls.ConsumerMng.getWalletConsumedLimit(
          {
            walletId: userWallets[0].id,
            transactionId: txnLimitDetails.transactionRequestTypeId,
          }
        );

        if (response.withError === false) {
          const groupDetails = _.find(allowedTransactionGroups, {
            transactionGroupId: response.body[0].transactionGroupId,
          });
          unitedInfo.groupDetails = groupDetails || {};
          unitedInfo.txnLimitDetails = txnLimitDetails || {};
          unitedInfo.limits = response.body[0] || 0;
          setLimits(unitedInfo);
          // infoLimitsDetails.current = {
          //   groupInMaxLimit: groupDetails.incomingMonthlyLimit,
          //   groupOutMaxLimit: groupDetails.outgoingMonthlyLimit,
          //   walletInLimit:
          //     reduxState.UserDetails.tierDetails.incomingMonthlyLimit,
          //   walletOutLimit:
          //     reduxState.UserDetails.tierDetails.outgoingMonthlyLimit,
          // };
        }
      } else {
        //todo case if transaction limit not found
        // setTxnMaxLimit(reduxState.UserDetails.availableBalance);
        // setConsumedLimit(0);
      }
      // setLoader(false);
    } catch (e) {
      Util.Functions.Logging(e, 'error');
      dispatch(SetToast('cannot display limits ', 'danger'));
    }
  };

  const onConfirm = async (values: any) => {
    return new Promise(async (resolve, reject) => {
      const transferTier = _.find(allowedTransactionRequestTypes, {
        transactionRequestTypeCode:
          Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
      });
      if (parseFloat(values.amount) > transferTier?.maxTransactionAmountLimit) {
        dispatch(
          SetToast(
            i18n.t('general.messages.55', {
              limit: transferTier?.maxTransactionAmountLimit,
            }),
            'danger'
          )
        );
        reject();
        return;
      }
      const totalAmt = parseFloat(values.amount);
      setTotalAmount(totalAmt);
      if (totalAmt > availableBalance) {
        modalRef?.current?.open('top');
        reject();
        return;
      }
      try {
        const response = await API.API_Calls.Transfers.walletToBankValidation({
          amount: parseFloat(values.amount),
          currency: 'SAR',
          sourceWalletNumber: userWallets[0].id,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
          sendAmountIncludingFees: includeFees,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        const txnAmt = response?.body[0]?.totalAmountToCollect;
        const txnVat = response?.body[0]?.vatAmt?.value;
        const feeCategory = response?.body[0]?.category;
        const feePercentage = response?.body[0]?.percentage;
        const txnFee = response?.body[0]?.feeAmt?.value;
        //get total and correct fee amount
        const calculation = Util.Functions.CalculateFees({
          category: feeCategory,
          percentage: feePercentage,
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: txnFee,
        });
        multiStepContext.setConfirmationData({
          txnAmt: txnAmt,
          txnCurrency: Util.Constants.CURRENCY,
          vatAmt: txnVat,
          feeAmt: calculation.fee,
          total: calculation.total,
          purpose: values.purposeOfTransfer,
          note: values.note,
        });
        multiStepContext.setActiveStep(1);
        resolve();
      } catch (e) {
        reject();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    });
  };

  return (
    <View {...getTestId('View.f7a67548-d01d-4dca-a812-31eb3fe9d5fb')}>
      <View
        {...getTestId('View.393ffb30-9d4c-4dad-ad63-281fc5847cfd')}
        style={{
          flexDirection: 'column',
          // flex: 1,
          alignItems: 'center',
        }}>
        <CircleIconView
          {...getTestId('CircleIconView.bdb62549-3c18-4ce4-9e3b-fdd213f99613')}
          type={props.img ? 'img' : 'text'}
          icon={
            props.img
              ? {name: props.img}
              : {color: AppStylesV2.content_inverted}
          }
          size={70}
          bg={Util.Functions.GetNameBgColor(
            multiStepContext.benefDetails.nickName
          )}
          label={multiStepContext.benefDetails.nickName}
        />
        <Text
          {...getTestId('Text.9c965bf8-d107-4378-8bf1-c373bc8a86fd')}
          weight={'regular'}
          size={8}
          color={AppStylesV2.content_heading}>
          {multiStepContext.benefDetails.nickName?.trim()}
        </Text>
      </View>
      <Text
        {...getTestId('Text.98a5ce3d-f5b3-4fb9-b004-fdd58fc1a992')}
        size={3}
        weight={'light'}
        color={AppStylesV2.content_paragraph}
        style={{marginVertical: 20}}
        align={'center'}>
        {multiStepContext.benefDetails.bankName} |{' '}
        {multiStepContext.benefDetails.iban}
      </Text>
      <Form
        {...getTestId('Form.e399cca2-c283-406e-8301-22a2e1e89aea')}
        validateSchema={Util.FormValidations.localBeneficiaryEnterAmount}
        enableReinitialize={true}
        initialValues={{
          amount: multiStepContext.values.amount || '',
          purposeOfTransfer: multiStepContext.values.purposeOfTransfer || '',
          note: multiStepContext.values.note || '',
        }}
        onSubmit={onConfirm}>
        {({handleSubmit, isSubmitting, setFieldValue, values}) => {
          return (
            <FormBody
              {...getTestId('FormBody.3faf6570-b33c-4db3-8be2-6ba888534495')}
              handleKeyboard={true}
              backgroundColor={'transparent'}
              containerStyle={{
                flexDirection: 'column',
                padding: 5,
              }}>
              <View {...getTestId('View.9f43f4d8-9a22-4555-bb85-e048fd1a1755')}>
                {!multiStepContext.isResend ? (
                  <View
                    {...getTestId('View.1fcd8f6a-a235-48c2-b227-e3048242f2e5')}
                    style={{marginBottom: 10}}>
                    <Field
                      {...getTestId(
                        'Field.cd85eccf-8eda-4981-be41-b035a6176c04'
                      )}
                      name={'amount'}
                      placeholder={t('general.enterAmt')}
                      type={'string'}
                      keyboardType={'decimal-pad'}
                      label={t('transfer.amount')}
                      maxLength={8}
                      component={InputField}
                      style={{marginBottom: 10}}
                      disabled={multiStepContext.isResend}
                    />
                    <View
                      {...getTestId(
                        'View.db5a866b-d79a-41bc-b26c-6b1e6923953e'
                      )}
                      style={{flexDirection: 'row'}}>
                      <Text
                        {...getTestId(
                          'Text.83082930-a9ec-4ec4-a3ea-804298cd156f'
                        )}
                        size={4}
                        color={AppStylesV2.content_paragraph}
                        style={{marginRight: 5}}>
                        {t('transfer.overallMoneyTransferLimit')}
                      </Text>
                      <Text
                        {...getTestId(
                          'Text.cef6358a-b4fe-4672-b782-06c40b40c3e1'
                        )}
                        size={4}
                        weight={'bold'}
                        color={AppStylesV2.content_paragraph}>
                        {Util.Functions.MoneyFormat(
                          limits?.groupDetails?.outgoingMonthlyLimit
                        )}
                      </Text>
                    </View>
                    <View
                      {...getTestId(
                        'View.5b213b58-09ff-4c32-ac30-c0756269b0f3'
                      )}
                      style={{flexDirection: 'row'}}>
                      <Text
                        {...getTestId(
                          'Text.8a25438f-a1bf-44e3-9690-8037c1b9ac93'
                        )}
                        size={4}
                        color={AppStylesV2.content_paragraph}
                        style={{marginRight: 5}}>
                        {t('transfer.remainingTransferLimit')}
                      </Text>
                      <Text
                        {...getTestId(
                          'Text.26064ac5-4272-4848-8c81-806f8bfd0654'
                        )}
                        size={4}
                        weight={'bold'}
                        color={AppStylesV2.content_paragraph}>
                        {Util.Functions.MoneyFormat(
                          Number(limits?.groupDetails?.outgoingMonthlyLimit) -
                            Number(limits?.limits?.outgoingMonthlyConsumption)
                        )}
                      </Text>
                    </View>
                  </View>
                ) : null}
                <Field
                  {...getTestId('Field.fd2b100c-33a3-4b1b-be3d-239910a33f33')}
                  name={'purposeOfTransfer'}
                  label={t('general.purposeOfTransfer')}
                  placeholder={t('general.pleaseSelect')}
                  validate={mandatoryValidation}
                  component={SelectInput}
                  style={{marginVertical: 10}}
                  options={Util.Constants.PURPOSE_OF_TRANSFER}
                />
                <Field
                  {...getTestId('Field.141b6e5a-0f46-4fa8-8dae-3756d80a185b')}
                  name={'note'}
                  label={t('moneyGram.note')}
                  placeholder={t('moneyGram.optional')}
                  component={InputField}
                />
                {/*<TermsAndConditions*/}
                {/*  setValue={setFieldValue}*/}
                {/*/>*/}
                {/* fees CheckBox  */}
                <View
                  {...getTestId('View.70a69abc-83b3-4c96-8552-1ef31bb5c5e7')}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: 20,
                    marginTop: 25,
                  }}>
                  <CheckBox
                    accessible={true}
                    accessibilityLabel={'auth_terms_and_conds'}
                    isActive={includeFees}
                    onClick={() => SetIncludeFees(!includeFees)}
                    style={{borderRadius: 4, width: 20, height: 20}}
                    id={{}}
                    color={AppStylesV2.secondary_yellow}
                  />
                  <View
                    {...getTestId('View.ca5063e4-a45b-46e2-99fe-532d3e8f1ce8')}
                    style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text
                      {...getTestId(
                        'Text.67feacb3-38a8-417b-91bc-1870162107fb'
                      )}
                      size={4}
                      weight={'light'}
                      style={{
                        marginLeft: 10,
                        fontSize: 14,
                        textTransform: 'capitalize',
                        color: AppStylesV2.content_heading,
                      }}>
                      {t('transfer.feesCheckBox')}
                    </Text>
                  </View>
                </View>
                <ConfirmSlider
                  {...getTestId(
                    'ConfirmSlider.817b52f8-bf35-491f-8bd3-6c14fcf4ff03'
                  )}
                  placeholder={t('beneficiaries.next')}
                  loading={isSubmitting}
                  onConfirm={handleSubmit}
                  isDisabled={
                    isSubmitting //|| values.termsAndConditions !== 'true'
                  }
                />
              </View>
            </FormBody>
          );
        }}
      </Form>
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.817b52f8-bf35-491f-8bd3-6c14fcf4ff03'
        )}
        modalRef={modalRef}
        maxHeight={470}
        title={t('general.insufficient')}
        description={t('general.messages.32', {
          amt1: Number(totalAmount - availableBalance).toFixed(2),
        })}
        onPressAddMoney={() => {
          modalRef?.current?.close();
          setTimeout(() => {
            DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
          }, 500);
        }}
        primartButtonTitle={t('EditAmount.Button')}
      />
    </View>
  );
};
