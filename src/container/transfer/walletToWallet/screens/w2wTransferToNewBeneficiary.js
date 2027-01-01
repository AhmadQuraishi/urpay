import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {SafeAreaView} from 'react-native-safe-area-context';
import {AppHeader} from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import InputField from '../../../../components/InputFieldsV2/textInput';
import Text from '../../../../components/TextV2';
import Button from '../../../../components/ButtonV2';
import API from '../../../../api';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const COUNTRY_CODE_DIGITS = Util.Constants.COUNTRY_CODE.replace(/\D/g, ''); // '966'
const COUNTRY_CODE_PREFIX = `+${COUNTRY_CODE_DIGITS}`;
const LOCAL_MOBILE_LENGTH = 9;

const normalizeMobile = (rawValue) => {
  let digits = rawValue.replace(/[^0-9]/g, '');

  // Strip country code prefixes (00966 or 966), including duplicates from displayed +966
  const intlPrefix = '00' + COUNTRY_CODE_DIGITS;
  let changed = true;
  while (changed) {
    changed = false;
    if (digits.startsWith(intlPrefix)) {
      digits = digits.slice(intlPrefix.length);
      changed = true;
    }
    if (digits.startsWith(COUNTRY_CODE_DIGITS)) {
      digits = digits.slice(COUNTRY_CODE_DIGITS.length);
      changed = true;
    }
  }

  // Strip leading zero (05XXXXXXXX → 5XXXXXXXX)
  if (digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  return digits.slice(0, LOCAL_MOBILE_LENGTH);
};

export const W2WTransferToNewBeneficiary = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const multiStepContext = useContext(MultiStepFlowContext);
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const [selection, setSelection] = useState({
    start: COUNTRY_CODE_PREFIX.length,
    end: COUNTRY_CODE_PREFIX.length,
  });
  const inputRef = useRef();

  const isValidMobile = Util.Functions.ValidateMobile('0' + mobile);
  const showValidationError =
    mobile.length === LOCAL_MOBILE_LENGTH && !isValidMobile;

  useEffect(() => {
    multiStepContext.setSelectedContact(null);
    inputRef.current.focus();
  }, []);
  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.fa3aade1-305d-4b65-b460-4b06dddd52dd')}
      style={styles.safeAreaView}>
      <AppHeader disableSafeArea 
        statusBarStyle={'dark-content'}
        bgColor={AppStylesV2.background_default}
        headerText={t('LocalTransfer.NewBeneficiary.Header')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: multiStepContext.cross,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.8f52dc41-6bc7-42dd-a1d9-d27c7d95a6b2')}
        bgColor={AppStylesV2.background_default}
        withScroll={false}
        withBottomPadding={false}>
        <Text
          {...getTestId('Text.ec7a6b33-9efc-4f5d-b32c-ff8165c9093f')}
          size={'24'}
          color={AppStylesV2.content_heading}
          weight={'regular'}
          style={{marginTop: 32}}>
          {t('W2W.NewNumber.Section')}
        </Text>
        <InputField
          {...getTestId('InputField.ecd15f43-ba3d-4c1d-a571-8f98de3876aa')}
          inputRef={inputRef}
          style={{marginTop: 24}}
          placeholder={t('W2W.NewNumber.Section')}
          label={t('W2W.NewNumber.Label')}
          keyboardType={'number-pad'}
          maxLength={25}
          value={COUNTRY_CODE_PREFIX + mobile}
          selection={selection}
          onSelectionChange={(e) => {
            const next = e.nativeEvent.selection;
            const min = COUNTRY_CODE_PREFIX.length;
            setSelection({
              start: Math.max(next.start, min),
              end: Math.max(next.end, min),
            });
          }}
          onChange={(value) => {
            if (
              (value.startsWith('+') && !value.startsWith(COUNTRY_CODE_PREFIX)) ||
              (value.startsWith('00') && !value.startsWith('00' + COUNTRY_CODE_DIGITS))
            ) {
              return;
            }
            const nextMobile = normalizeMobile(value);
            setMobile(nextMobile);
            const caret = COUNTRY_CODE_PREFIX.length + nextMobile.length;
            setSelection({start: caret, end: caret});
          }}
          validationMessage={
            showValidationError
              ? t('general.messages.14')
              : undefined
          }
        />
      </PageContainer>
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.cec33417-7c7c-4e61-aef3-48c17dcbbac2'
        )}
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
          label={t('General.Next')}
          loading={loading}
          action={async () => {
            Keyboard.dismiss();
            let contact = {
              mobile: '+966' + mobile,
              isURPay: false,
            };

            try {
              setLoading(true);
              const response =
                await API.API_Calls.General.consumerContactsFilter2({
                  mobileContacts: ['+966' + mobile],
                });
              contact = {
                isURPay:
                  !!response.body.activeMobileContacts?.[0]?.productTierCode,
                mobile: '+966' + mobile,
                tier: response.body.activeMobileContacts?.[0]?.productTierCode,
              };
            } catch (e) {
              console.error('consumerContactsFilter2', e);
            } finally {
              setLoading(false);
            }
            await multiStepContext.setSelectedContact(contact, () => {
              if (!contact.isURPay) {
                multiStepContext.openModal();
              } else {
                multiStepContext.mergeState({
                  activeStep: multiStepContext.state.editTransfer ? 4 : 1,
                });
              }
            });
          }}
          disabled={!isValidMobile}
          containerStyle={{width: '90%'}}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    safeAreaView: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
  });
