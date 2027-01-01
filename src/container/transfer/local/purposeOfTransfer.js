import getTestId from 'urpay/utils/getTestId';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppHeader } from '../../../components/AppHeaderV2';
import Text from '../../../components/TextV2';
import { MultiStepFlowContext } from '../../../components/MultiStepFlow/multiStepFlow';
import InputField from '../../../components/InputFieldsV2/textInput';
import Button from '../../../components/ButtonV2';
import Switcher from '../../../components/InputFieldsV2/Switcher';
import RadioButton from '../../../components/InputFieldsV2/RadioButton';
import API from 'urpay/api';
import { Util } from 'urpay/utils';
import { SetToast } from 'urpay/redux/redux.actions';
import { getUserWallets } from 'urpay/redux/redux.selectors';
import { Form } from 'src/components/Form';
import { Field } from 'formik';
import { useTheme } from 'src/Theme/useTheme';
import { useRoute } from '@react-navigation/native';
import {
  savePurposeOfTransfer,
  TRANSFER_TYPES,
} from 'src/util/purposeOfTransferStorage';

const PurposeOfTransfer = (props) => {
  const { AppStylesV2 } = useTheme();
  const multiStepContext = useContext(MultiStepFlowContext);
  const navigation = useNavigation();
  const route = useRoute();
  const inputRef = useRef();
  const [includeFees, setIncludeFees] = useState(
    multiStepContext.state.includeFees
  );
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const userWallets = useSelector(getUserWallets);
  const sourceWalletNumber = userWallets?.[0].id;
  const dispatch = useDispatch();

  useEffect(() => {
    if (multiStepContext.state.editNote) {
      inputRef.current?.focus();
      multiStepContext.setState((prev) => ({
        ...prev,
        editNote: false,
      }));
    }
  }, [multiStepContext.state.editNote]);

  const nextStep = useCallback(
    async (values) => {
      try {
        setLoading(true);
        const response = await API.API_Calls.Transfers.walletToBankValidation({
          amount: parseFloat(multiStepContext.state.amount),
          currency: 'SAR',
          sourceWalletNumber: sourceWalletNumber,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
          sendAmountIncludingFees: includeFees,
          beneficiaryId: multiStepContext.state.selectedContact.beneficiaryId,
          notes: values.notes,
        });
        setLoading(false);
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

        savePurposeOfTransfer(
          TRANSFER_TYPES.LOCAL,
          multiStepContext.state.selectedContact?.beneficiaryId,
          values.purposeOfTransfer
        );
        multiStepContext.setState((prev) => ({
          ...prev,
          txnAmt: txnAmt,
          txnCurrency: Util.Constants.CURRENCY,
          vatAmt: txnVat,
          feeAmt: calculation.fee,
          total: calculation.total,
          activeStep: prev.activeStep + 1,
          sourceWalletNumber: sourceWalletNumber,
          includeFees,
          additionalNotes: values.notes,
          selectedPurpose: values.purposeOfTransfer,
        }));
      } catch (e) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    },
    [dispatch, includeFees, multiStepContext, sourceWalletNumber]
  );

  const prevStep = useCallback(() => {
    const isContactSent = route.params?.contact;
    multiStepContext.setState((prev) => {
      let activeStep = 1;
      if (prev.isNewBeneficiary) {
        activeStep = prev.newBeneficiaryCreated ? 1 : 4;
      }
      return {...prev, activeStep};
    });
  }, [multiStepContext]);

  const [error, setError] = useState('');

  const validate = useCallback(
    (value, name) => {
      if (name === 'purposeOfTransfer') {
        if (!value) {
          return t('general.pleaseSelect');
        } else {
          return '';
        }
      }
      const reg = new RegExp(/^[a-zA-Zء-ي]{2,}( [a-zA-Zء-ي]{2,}){0,49}$/);
      if (value?.length > 0 && !reg.test(value)) {
        setError(t('errorCodes.E201012'));
        return t('errorCodes.E201012');
      }
      setError('');
      return '';
    },
    [t]
  );

  return (
    <Form
      initialValues={{
        notes: multiStepContext.state?.additionalNotes,
        purposeOfTransfer: multiStepContext.state?.selectedPurpose,
      }}
      onSubmit={nextStep}
    >
      {({ handleSubmit, isValid }) => (
        <SafeAreaView
          {...getTestId('SafeAreaView.0f7d4f3a-d627-4414-90c3-ae6a0457e855')}
          style={{
            height: '100%',
            backgroundColor: AppStylesV2.background_default,
          }}
        >
          <AppHeader disableSafeArea 
            bgColor={AppStylesV2.background_default}
            statusBarStyle={'dark-content'}
            headerText={t('LocalTransfer.Header')}
            leftIcon={{
              icon: 'ArrowLeft',
              action: prevStep,
            }}
            rightIcon={[
              {
                icon: 'Cancel',
                fill: AppStylesV2.primary,
                action: navigation.goBack,
              },
            ]}
          />
          <KeyboardAwareScrollView
            {...getTestId(
              'KeyboardAwareScrollView.7cf8b01a-0af5-4ef1-8dc2-a21b7f36f313'
            )}
            enableAutomaticScroll
            enableResetScrollToCoords
            keyboardOpeningTime={0}
            extraScrollHeight={Platform.select({
              ios: 70,
              android: 40,
            })}
            enableOnAndroid
          >
            <View
              {...getTestId('View.8478ad4b-331c-4dc7-89e2-53b572375273')}
              style={{
                marginTop: 38,
                marginBottom: 16,
                marginHorizontal: AppStylesV2.page_padding,
                height: '100%',
              }}
            >
              <Text
                {...getTestId('Text.8be524ce-9982-4c07-bdcc-8e587fdb9f2c')}
                size="24"
                weight={'regular'}
              >
                {t('Amount.Section1')}
              </Text>
              <Field
                {...getTestId('Field.33371a47-2c60-409a-b9bd-56923138447b')}
                component={RadioButton}
                style={{ marginTop: 24 }}
                type={'filled'}
                validate={(val) => validate(val, 'purposeOfTransfer')}
                name={'purposeOfTransfer'}
                options={Util.Constants.PURPOSE_OF_TRANSFER}
              />
              <Text
                {...getTestId('Text.94089706-38ea-4709-9c0f-7fe10dba3f57')}
                size="24"
                weight={'regular'}
                style={{ marginVertical: 25 }}
              >
                {t('Amount.Section2')}
              </Text>
              <Field
                {...getTestId('Field.33371a47-2c60-409a-b9bd-56923138447b')}
                keyboardType={'default'}
                component={InputField}
                multiline={true}
                numberOfLines={10}
                maxLength={80}
                showLength={true}
                style={styles.messageInputArea}
                inputFieldStyle={styles.messageInput}
                validate={validate}
                label={t('Amount.Label5')}
                name={'notes'}
                inputRef={inputRef}
                validationMessage={error}
              />
              {/* <View
                {...getTestId('View.8230c890-0b86-4b33-981d-cd7a008f454f')}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'row',
                  marginTop: 10,
                }}>
                <Switcher
                  name="includeFees"
                  {...getTestId(
                    'Switcher.5f464290-aac0-4fb3-b5ca-0b87c0bbf5c9'
                  )}
                  initialValue={includeFees}
                  value={includeFees}
                  upperFunction={(val) => {
                    setIncludeFees(val);
                  }}
                />
                <Text
                  {...getTestId('Text.058bb071-0a3b-4f44-8ebb-8f103ea32a00')}
                  size={'14'}
                  color={AppStylesV2.content_paragraph}
                  style={{marginLeft: 8, marginBottom: -8}}>
                  {t('popup.includeFees')}
                </Text>
              </View> */}
            </View>
          </KeyboardAwareScrollView>
          <Button
            label={t('General.Next')}
            action={handleSubmit}
            disabled={loading || !isValid}
            loading={loading}
            containerStyle={{
              marginHorizontal: 16,
              marginVertical: 10,
            }}
          />
        </SafeAreaView>
      )}
    </Form>
  );
};

export default PurposeOfTransfer;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 120,
  },
  messageInput: {
    height: 100,
  },
});
