// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import _ from 'lodash';

import {CircleIconView} from '../../components/CircleIconView';
import Text from '../../components/Text';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import LabelValue from '../../components/LabelValue/labelValue';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {Button_Icon} from '../../components/Button.Icon';
import {SendMoneyToLocalBeneficiaryProcessContextType} from './sendMoneyToLocalBeneficiaryProcess';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import OTP from '../../components/OTP';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToLocalBeneficiaryProcessConfirmation = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToLocalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const [submitting, setSubmitting] = React.useState(false);

  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const otpModalRef = React.useRef<any>(null);
  const [forceResend, setForceResend] = React.useState(false);
  const [date, setDate] = React.useState(null);
  const [loading, setLoader] = React.useState(false);
  const otpRef = React.useRef<string>('');
  const goBack = () => {
    multiStepContext.setActiveStep(0);
  };

  const getPhoneNumber = () => {
    return ' 05XXXX' + userMobile.substring(9);
  };

  const setForceResendState = (forceResend) => {
    setForceResend(forceResend);
  };

  const onConfirm = async () => {
    let dateFormat = moment(new Date())
      .format('YYYY-MM-DD hh:mm:ss')
      .toString();
    setDate(dateFormat);
    setSubmitting(true);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose:
          Util.Constants.OTP_GENERATION_PURPOSE.LOCAL_BENEFICIARY_TRANSFER,
        params: {
          sourceWalletNumber: userWallets[0].id,
          targetAdhocBeneficiaryIBAN: multiStepContext.benefDetails.iban,
          AMOUNT: parseFloat(
            multiStepContext.confirmationData.txnAmt
          ).toString(),
          DATE_TIME: dateFormat,
        },
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      // else {
      //   dispatch(SetToast(t('authentication.messages.16'), 'success'));
      // }

      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.OTPReference;

      //open OTP modal
      otpModalRef.current.open('top');
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setSubmitting(false);
  };

  const onOTPSubmit = async (otp) => {
    try {
      setLoader(true);
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose:
          Util.Constants.OTP_GENERATION_PURPOSE.LOCAL_BENEFICIARY_TRANSFER,
        params: {
          sourceWalletNumber: userWallets[0].id,
          targetAdhocBeneficiaryIBAN: multiStepContext.benefDetails.iban,
          AMOUNT: parseFloat(
            multiStepContext.confirmationData.txnAmt
          ).toString(),
          DATE_TIME: date,
        },
      });
      setLoader(false);
      if (response.withError === true) {
        if (response.errorCode === 'E430057') {
          setForceResend(true);
          dispatch(SetToast(t('authentication.messages.16'), 'success', false));
        } else {
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
          );
        }
        return Promise.reject();
      }
      //close OTP modal
      otpModalRef.current.close();
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      setLoader(false);
      console.error(e);
      if (e.errorCode === 'E430057') {
        setForceResend(true);
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setSubmitting(false);
      return Promise.reject();
    }
    await walletToBankExecute();
  };

  const walletToBankExecute = async () => {
    try {
      setSubmitting(true);
      if (multiStepContext.confirmationData) {
        const response = await API.API_Calls.Transfers.walletToBankExecute({
          amount: parseFloat(multiStepContext.confirmationData.txnAmt),
          currency: 'SAR',
          beneficiaryId: multiStepContext.benefDetails.beneficiaryId,
          sourceWalletNumber: userWallets[0].id,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
          transactionPurpose: multiStepContext.confirmationData.purpose,
          transactionDescription: multiStepContext.confirmationData.note,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setSubmitting(false);
          return;
        }
        multiStepContext.setTxnId(response.body.txnRef);
        multiStepContext.setActiveStep(2);
      }
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <View
      {...getTestId('View.85553e28-c632-4b72-985b-fefc1f486380')}
      style={{marginBottom: 20, marginHorizontal: 16}}>
      <View
        {...getTestId('View.a05e49f6-c34e-4490-bf48-eea00553d1ca')}
        style={{
          flexDirection: 'column',
          // flex: 1,
          alignItems: 'center',
          marginBottom: 20,
        }}>
        <CircleIconView
          {...getTestId('CircleIconView.857eb63f-f8ae-4e52-91e4-76ceff8d8d4a')}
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
          {...getTestId('Text.d1c62925-a3c3-4aec-9a7d-36742645babf')}
          weight={'regular'}
          size={8}
          color={AppStylesV2.content_heading}>
          {multiStepContext.benefDetails?.nickName?.trim()}
        </Text>
        <Button_Icon
          style={{position: 'absolute', right: 10, top: 10}}
          icon={'Edit'}
          color={AppStylesV2.secondary_yellow}
          size={20}
          onPress={goBack}
        />
      </View>
      <View {...getTestId('View.f8a54959-eb14-40fc-ab3d-c1e9c2aefebf')}>
        <LabelValue
          data={[
            {
              label: t('contacts.iban'),
              value: multiStepContext.benefDetails.iban,
            },
            {
              label: t('contacts.contactName'),
              value: multiStepContext.benefDetails.accountHolderName,
            },
            {
              label: t('contacts.bankName'),
              value: multiStepContext.benefDetails.bankName,
            },
            {
              label: t('beneficiaries.relationsShip'),
              value: _.find(Util.Constants.RELATION_SHIP_LIST, {
                value: multiStepContext.benefDetails.relationship,
              }).label,
            },
            //TODO: check this
            {
              label: multiStepContext.benefDetails.nickName
                ? t('beneficiaries.nickname')
                : null,
              value: multiStepContext.benefDetails.nickName,
            },

            {
              label: 'line',
              value: '',
            },
            {
              label: t('transfer.transferAmt'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.confirmationData.txnAmt
              ),
              currency: t('general.sar'),
              type: 'amount',
            },
            {
              label: t('general.purposeOfTransfer'),
              value: _.find(Util.Constants.PURPOSE_OF_TRANSFER, {
                value: multiStepContext.confirmationData.purpose,
              }).label,
            },
            {
              label: t('general.note'),
              value: multiStepContext.confirmationData.note || '---',
            },
            {
              label: t('transfer.fee'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.confirmationData.feeAmt
              ),
              currency: t('general.sar'),
              type: 'amount',
            },
            {
              label: t('transfer.vat'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.confirmationData.vatAmt
              ),
              currency: t('general.sar'),
              type: 'amount',
            },
            ...(multiStepContext.confirmationData.discount > 0
              ? {
                  label: 'Discount',
                  type: 'amount',
                  value: Util.Functions.MoneyFormat(
                    multiStepContext.confirmationData.discount
                  ),
                }
              : []),
            ,
            {
              label: t('transfer.totalAmt'),
              keyColor: AppStylesV2.content_heading,
              value: Util.Functions.MoneyFormat(
                multiStepContext.confirmationData.total
              ),
              bold: true,
              currency: t('general.sar'),
              type: 'amount',
            },
          ]}
        />
      </View>
      <ConfirmSlider
        {...getTestId('ConfirmSlider.8547abe0-dff1-409d-a910-fd82b03f759b')}
        loading={submitting}
        onConfirm={onConfirm}
        isDisabled={submitting}
        // style={{marginTop: 20}}
      />
      <SliderModalV2
        {...getTestId('SliderModalV2.7be5ea9b-3f49-41f6-b200-b0108eae1082')}
        ref={otpModalRef}
        closeClickOutSide={true}
        avoidKeyboard={true}>
        <View
          {...getTestId('View.b0a589a6-4f0d-444a-9279-1bae398874ab')}
          style={{justifyContent: 'center', alignItems: 'center'}}>
          <Text
            {...getTestId('Text.3d505c9f-a428-45b5-982a-f948c4a0f764')}
            size={20}
            weight={'bold'}>
            {t('authentication.verificationCode')}
          </Text>
          <View
            {...getTestId('View.af797865-fbfd-41f9-93fc-abe9cc7295bc')}
            style={{marginHorizontal: 20}}>
            <Text
              {...getTestId('Text.6970416c-e4e2-43e2-bbdd-48b1d870e595')}
              size={10}
              color={AppStylesV2.content_paragraph}
              style={{textAlign: 'center'}}>
              {t('authentication.messages.3')}
              {getPhoneNumber()}
            </Text>
          </View>
        </View>
        <OTP
          {...getTestId('OTP.992c63e9-f4e8-4d66-8962-52d952b120a0')}
          autoFocus={true}
          onSubmit={onOTPSubmit}
          resendAction={onConfirm}
          forceResend={forceResend}
          setForceResend={setForceResendState}
          close={() => {}}
          isPage={false}
        />
      </SliderModalV2>
    </View>
  );
};
