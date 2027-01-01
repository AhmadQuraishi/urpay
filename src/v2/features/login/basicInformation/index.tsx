import React, { useMemo, useRef } from 'react';
import { View } from 'react-native';
// V2 Components
import Screen from 'src/v2/components/templates/screens/screen';
import Form from 'src/v2/components/atoms/form';
import InputField from 'src/v2/components/atoms/inputField';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
// Utils and API
import { Util } from 'urpay/utils';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
// Controller
import { useController } from './useController';
// Styles
import { styles } from './styles';
import { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';
import { Field, FormikProps } from 'formik';
import { ChangeMobileSheet } from '../../changeMobileNumber';
import { PageSpace } from 'urpay/components';
import { SelectInput } from 'src/components/InputFieldsV2/SelectInput';
import { useTranslation } from 'react-i18next';
import {
  ROUTE_MODE_KEY,
  getRouteMode,
  setRouteMode as setRouteModeGlobal,
} from 'src/components/RouteModeSwitcher';

const Login: React.FC = () => {
  // Hooks
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);
  const idRef = useRef(null);
  const { t } = useTranslation();
  // Controller
  const {
    values,
    mobile,
    isCheckAccount,
    onLogin,
    alertRef,
    handleCloseUpdateMobileNumberPopup,
    otpAndNavigate,
    currentEnv,
    environments,
    isSITBundle,
    handleEnvChange,
  } = useController();
  const formRef = useRef<FormikProps<any>>(null);

  // Header configuration
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'POP',
      headerLabel: { key: 'neopLogin.Login.Title' },
      subTitleLabel: { key: 'neopLogin.Login.Description' },
    }),
    [viewStyle.languageButton, AppStylesV2.content_inverted]
  );

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'Login.Button' },
        onPress: () => formRef?.current?.submitForm(),
        loading: isSubmitting,
      },
    }),
    [isSubmitting]
  );

  return (
    <>
      <Screen
        contentStyle={viewStyle.container}
        headerProps={headerProps}
        footerProps={footerProps}
        enableKeyboardAvoidance={true}
      >
        <Form
          innerRef={formRef}
          initialValues={{
            mobile: '',
            id: '',
            env: currentEnv,
            routeMode: getRouteMode(),
          }}
          validationSchema={Util.FormValidations.login}
          enableReinitialize={true}
          onSubmit={onLogin}
        >
          {(formikProps) => {
            // Update local loading state when Formik's isSubmitting changes
            React.useEffect(() => {
              setIsSubmitting(formikProps.isSubmitting);
            }, [formikProps.isSubmitting]);

            return (
              <View>
                {isSITBundle ? (
                  <>
                    <Field
                      name="env"
                      label={t('SIT.Label1')}
                      header={t('SIT.Environment.Title')}
                      component={SelectInput}
                      modalHeight={500}
                      options={environments}
                      searchPlaceholder={t('Search.Placeholder1')}
                      onValueChange={(env: string) => {
                        handleEnvChange(env);
                      }}
                    />
                    <PageSpace size={20} />
                    <Field
                      name="routeMode"
                      label={'Route Mode'}
                      header={'Select Route Mode'}
                      component={SelectInput}
                      modalHeight={300}
                      options={[
                        { label: 'Legacy (old routes)', value: 'legacy' },
                        { label: 'Revamp (v2 routes)', value: 'v2' },
                      ]}
                      searchPlaceholder={'Search...'}
                      onValueChange={(mode: string) => {
                        setRouteModeGlobal(mode as 'legacy' | 'v2');
                      }}
                    />
                    <PageSpace size={20} />
                  </>
                ) : null}
                <Field
                  name="mobile"
                  component={InputField}
                  keyboardType="phone-pad"
                  placeholder={{ key: 'LoginReg.Registration.Label1' }}
                  returnKeyType="done"
                  style={viewStyle.inputField}
                  disabledCountryCode
                  nextAutoSelectedRef={idRef}
                  fieldFormatter={Util.Functions.ConvertDigitsToArabic}
                />

                <Field
                  forwardRef={idRef}
                  name="id"
                  component={InputField}
                  keyboardType="numeric"
                  placeholder={{ key: 'LoginReg.Registration.Label2' }}
                  returnKeyType="done"
                  style={viewStyle.inputField}
                  fieldFormatter={Util.Functions.ConvertDigitsToArabic}
                />
              </View>
            );
          }}
        </Form>
      </Screen>

      <ChangeMobileSheet
        ref={alertRef}
        onCancel={handleCloseUpdateMobileNumberPopup}
        onConfirm={() => {
          otpAndNavigate(
            mobile,
            values?.[0]?.id || '',
            { isRegistered: true, isMobileChanged: true },
            values?.[1],
            isCheckAccount
          );
        }}
        isCheckAccount={isCheckAccount}
      />
    </>
  );
};

export default Login;
