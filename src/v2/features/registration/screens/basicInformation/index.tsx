import React, {useEffect, useMemo, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {IFormBuilderRef} from 'src/v2/components/organisms/formBuilder';
import {Util} from 'urpay/utils/index';
import Form from 'src/v2/components/atoms/form';
import {Field, FormikProps} from 'formik';
import PhoneNumberField from 'src/v2/components/organisms/form/phoneNumberField';
import InputField from 'src/v2/components/atoms/inputField';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import CheckView from 'src/v2/components/atoms/checkView';
import Title from 'src/v2/components/atoms/title';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {useController} from './useController';
import {TermsAndConditions} from 'src/v2/constants/termsAndConditions';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';

export const BasicInformation: React.FC = () => {
  const style = useStyle(styles);
  const formRef = useRef<IFormBuilderRef>(null);
  const idRef = useRef();
  const {onSubmit, promotionalConsent, setPromotionalConsent} = useController();
  const [isValid, setIsValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'neopRegistration.Code.Title'},
      subTitleLabel: {key: 'neopRegistration.Code.Description'},
      stepsProps: {
        steps: 5,
        currentStep: 1,
      },
    }),
    []
  );

  const acceptancelinks = useMemo(
    () => [
      {
        buttonLabel: {key: 'TNC.Button2'},
        link: TermsAndConditions.RegistrationTermsUrl,
      },
      {
        buttonLabel: {key: 'general.privacy'},
        link: TermsAndConditions.RegistrationPrivacyUrl,
      },
    ],
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'Register.Button'},
        onPress: () => formRef.current?.submitForm(),
        loading: isSubmitting,
        disabled: !isValid || isSubmitting,
      },
      bottomChildren: (
        <CheckView
          checked={promotionalConsent}
          onChange={setPromotionalConsent}
          style={style.checkBox}>
          <View style={style.checkBoxLabel}>
            <Title label={{key: 'neopLog&Reg.Promot.Checkbox'}} textSize="S" />
          </View>
        </CheckView>
      ),
      acceptancelinks,
      inKeyboardAvoidingView: true,
    }),
    [
      isValid,
      isSubmitting,
      formRef,
      acceptancelinks,
      promotionalConsent,
      setPromotionalConsent,
      style.checkBox,
      style.checkBoxLabel,
    ]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps} enableKeyboardAvoidance={false}>
      <View style={style.container}>
        <Form
          innerRef={formRef as any}
          initialValues={{
            mobile: '',
            id: '',
            hasReferral: false,
            referralCode: '',
          }}
          onSubmit={onSubmit}
          validationSchema={Util.FormValidations.registration}>
          {(formikProps: FormikProps<any>) => {
            useEffect(() => {
              setIsValid(formikProps.isValid);
            }, [formikProps.isValid]);
            useEffect(() => {
              setIsSubmitting(formikProps.isSubmitting);
            }, [formikProps.isSubmitting]);
            return (
              <>
         
                <Field
                  name="mobile"
                  component={PhoneNumberField}
                  keyboardType="phone-pad"
                  placeholder={{key:'neopRegistration.Code.Placeholder3'}}
                  returnKeyType="done"
                  nextAutoSelectedRef={idRef}
                  withCountryCode={false}
                />

                <Field
                  forwardRef={idRef}
                  name="id"
                  component={InputField}
                  keyboardType="numeric"
                  placeholder={{key:"LoginReg.Registration.Label2"}}
                  returnKeyType="done"
                  style={style.inputField}
                />

                <Field
                  name="hasReferral"
                  value={formikProps.values.hasReferral}
                  component={SwitchButton}
                  label={{key: 'DoYouHaveInvitatonCode.Toggle'}}
                  returnKeyType="done"
                  style={style.inputField}
                  onValueChange={(value) => {
                    formikProps.setFieldValue('hasReferral', value);
                    if (!value) {
                      formikProps.setFieldValue('referralCode', '');
                    }
                  }}
                />
                {formikProps?.values?.hasReferral && (
                  <Field
                    name="referralCode"
                    component={InputField}
                    placeholder={{key:"Referral.InvCode.Placeholder2"}}
                    returnKeyType="done"
                    style={style.inputField}
                  />
                )}
              </>
            );
          }}
        </Form>
      </View>
    </ScreenWithScroll>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginTop: AppStylesV2.field_top_padding,
    },
    inputField: {
      marginTop: AppStylesV2.page_padding,
    },
    checkBox: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 8,
      alignItems: 'flex-start',
    },
    checkBoxLabel: {
      flex: 1,
    },
  });
