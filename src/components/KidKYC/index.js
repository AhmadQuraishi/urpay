// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useMemo} from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeaderV2';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Util} from 'urpay/utils';
import {Field} from 'formik';
import {SelectInput} from '../../components/InputFieldsV2/SelectInput';
import Button from '../../components/ButtonV2';
import {TextInputField} from '../../components/InputFieldsV2';
import Text from '../../components/TextV2';
import type {SelectInputProps} from '../../components/InputFieldsV2/SelectInput';
import type {GetConsumerDetailsResType} from '../../api/consumerMng.types';
import {useNavigation} from '@react-navigation/core';

import {LOGIN_STATUS, SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getLoginStatus,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';
import {PageSpace} from '../PageSpace/pageSpace.tsx';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import PepFlowSection from 'src/components/PepFlowSection';

const {height} = Dimensions.get('window');

type Values = Pick<
  GetConsumerDetailsResType,
  | 'incomeRange'
  | 'basicIncomeSource'
  | 'employmentStatus'
  | 'isPoliticallyRelated',
>;

type Props = {
  onPressBack?: () => void,
  onSubmit: (values: Values) => void | Promise<void>,
  initialValues?: Values,
  hideBottomBar?: boolean,
  isLoggedIn?: boolean,
  source?: 'P' | 'R',
};

export const KidKYC = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const [submitting, setSubmitting] = React.useState(false);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const loginStatus = useSelector(getLoginStatus);
  const rules = useSelector(getUserUpgradeConsumerRules);

  const isDormant = useMemo(
    () =>
      [
        Util.Constants.KYC_REQUIRED_REASON.DORMANT,
        Util.Constants.KYC_REQUIRED_REASON.DORMANT_UNCLAIMED,
      ].some((item) => item === rules?.kycRequiredReason),
    [rules?.kycRequiredReason]
  );

  const formikRef = React.useRef(null);
  const selectRef = React.useRef(null);
  const [basicIncomeSource, setBasicIncomeSource] = React.useState(
    props.initialValues?.basicIncomeSource
  );
  const [incomeRange, setIncomeRange] = React.useState(
    props.initialValues?.incomeRange
  );

  const isLoggedIn = useMemo(
    () => loginStatus === LOGIN_STATUS.USER_LOGGED_IN,
    [loginStatus]
  );

  React.useEffect(() => {
    if (props.hideBottomBar) {
      dispatch(SetIsTabsShowing(false));
      return () => {
        dispatch(SetIsTabsShowing(true));
      };
    }
  }, [props.hideBottomBar]);

  const onSubmit = React.useCallback(
    async (
      values: Values,
      actions: {setSubmitting: (value: boolean) => void}
    ) => {
      setSubmitting(true);
      await props.onSubmit({
        ...values,
        isPolitically:
          String(values?.isPoliticallyRelated) === 'true' ? true : false,
        employmentStatus: 'Student',
      });
      setSubmitting(false);
    },
    [props.onSubmit]
  );

  const incomeModalRightIcon = React.useMemo(
    () => [{icon: 'Cancel', action: () => selectRef.current?.close()}],
    []
  );

  const CustomIncomeSourceInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      return (
        <SelectInput
          {...getTestId('SelectInput.c2e8cc7d-c813-4758-929c-abf7c0ce3cd4')}
          {...inputProps}
          onValueChange={setBasicIncomeSource}
          searchPlaceholder={t('Search.Placeholder1')}
          type="searchable"
          header={t(
            props.initialValues
              ? 'Family.Info.Label2'
              : 'FamilyWallet.PersKId.Lable2'
          )}
        />
      );
    },
    [!!props.initialValues]
  );

  const CustomIncomeRangeInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      return (
        <SelectInput
          {...getTestId('SelectInput.ad66f38d-acb1-4f7b-bf46-3a5338d4b9be')}
          {...inputProps}
          onValueChange={setIncomeRange}
          searchPlaceholder={t('Search.Placeholder1')}
          type="searchable"
          header={t(
            props.initialValues
              ? 'Family.Info.Label3'
              : 'FamilyWallet.PersKId.Lable3'
          )}
        />
      );
    },
    [!!props.initialValues]
  );

  const leftIcon = React.useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: () =>
        props.onPressBack ? props.onPressBack() : navigation.goBack(),
      size: 16,
    }),
    [props.onPressBack, navigation]
  );

  return (
    <PageContainer
      {...getTestId('PageContainer.8e625969-d98a-4882-ba7a-b53a0982f221')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        leftIcon={isLoggedIn ? leftIcon : undefined}
        headerText={t(
          props.initialValues ? 'Family.Info.Header' : 'Login.PersInfo.Header'
        )}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />

      <Form
        enableReinitialize
        {...getTestId('Form.6ede04f7-6e46-46d9-a834-f6bcfa100036')}
        innerRef={formikRef}
        initialValues={
          props?.initialValues &&
          !(
            props.initialValues?.employmentStatus === null &&
            props.initialValues?.incomeRange === null &&
            props.initialValues?.basicIncomeSource === null
          )
            ? {
                ...props.initialValues,
                isPoliticallyRelated: props.initialValues?.isPoliticallyRelated
                  ? 'true'
                  : 'false',
              }
            : {
                incomeRange: '',
                basicIncomeSource: '',
                employmentStatus: Util.Constants.EMPLOYMENT_STATUS.filter(
                  (r) => r.value === 'Student'
                )[0].label,
                isPoliticallyRelated: 'false',
              }
        }
        onSubmit={onSubmit}
        validateSchema={Util.FormValidations.KYC}>
        {({values, setFieldValue, isSubmitting}) => {
          const handlePepToggleChange = React.useCallback(
            (enabled) => {
              setFieldValue('isPoliticallyRelated', enabled ? 'true' : 'false');
            },
            [setFieldValue]
          );

          return (
            <FormBody
              {...getTestId('FormBody.5faddd3e-2a92-404b-8d96-37dd52bc0041')}
              handleKeyboard={true}
              backgroundColor={AppStylesV2.background_default}>
              <View
                {...getTestId('View.356cea09-2f40-4a76-8201-f59eefcfd8ef')}
                style={styles.topContainer}>
                <Text
                  {...getTestId('Text.c2d0729d-d67c-45b3-af8f-41ae91ac4516')}
                  size="24"
                  weight="regular">
                  {t(
                    props.initialValues
                      ? 'Family.Info.Title'
                      : 'FamilyWallet.PersKId.Section'
                  )}
                </Text>
                <Text
                  {...getTestId('Text.17d33b7b-7c07-4155-a4d3-bc2f5fb2ffbf')}
                  size="14"
                  weight="light"
                  color={AppStylesV2.content_paragraph}
                  style={styles.descriptionText}>
                  {t(
                    isDormant
                      ? 'LoginReg.Reactivate.Description'
                      : props.initialValues
                        ? 'Family.Info.Description'
                        : 'FamilyWallet.PersKId.Description'
                  )}
                </Text>
              </View>

              <Field
                {...getTestId('Field.f1559c7f-495b-42bc-a0e2-f49388c92689')}
                name="employmentStatus"
                label={t(
                  props.initialValues
                    ? 'Family.Info.Lable1'
                    : 'FamilyWallet.PersKId.Lable1'
                )}
                component={TextInputField}
                options={Util.Constants.EMPLOYMENT_STATUS.filter(
                  (r) => r.value === 'Student'
                )}
                style={styles.inputContainer}
                disabled={true}
                placeholder={t('KYC.pleaseSelect')}
              />

              <Field
                {...getTestId('Field.7ba733c9-9c69-4325-a5e3-61ffe0e6105f')}
                name="basicIncomeSource"
                label={t(
                  props.initialValues
                    ? 'Family.Info.Label2'
                    : 'FamilyWallet.PersKId.Lable2'
                )}
                component={CustomIncomeSourceInput}
                options={Util.Constants.BASIC_INCOME_SOURCE}
                style={styles.inputContainer}
                disabled={formikRef.current?.isSubmitting}
              />
              <Field
                {...getTestId('Field.06c522a9-a37b-4cd6-a6b5-705a3cb5f23f')}
                name="incomeRange"
                label={t(
                  props.initialValues
                    ? 'Family.Info.Label3'
                    : 'FamilyWallet.PersKId.Lable3'
                )}
                component={CustomIncomeRangeInput}
                options={Util.Constants.INCOME_RANGE}
                style={styles.inputContainer}
                disabled={formikRef.current?.isSubmitting}
              />
              <PepFlowSection
                disabled={isSubmitting}
                source={props.source || 'P'}
                initialRelated={values.isPoliticallyRelated === 'true'}
                label={t(
                  props.initialValues
                    ? 'Family.Info.Toggle'
                    : 'Login.PersInfo.Toggle1'
                )}
                onToggleStateChange={handlePepToggleChange}
              />
              <View
                {...getTestId('View.df937ab2-9a53-4d60-a0ef-7c5a62260c3b')}
                style={styles.bottomContainer}>
                <PageSpace
                  {...getTestId(
                    'PageSpace.06b4f887-1edc-492e-927b-1477550885ba'
                  )}
                  size={280}
                />
                <Button
                  label={t(
                    props.initialValues ? 'Update.Button' : 'KYC.submit'
                  )}
                  disabled={
                    submitting ||
                    !values.basicIncomeSource ||
                    !values.incomeRange
                  }
                  loading={submitting}
                  action={async () => {
                    if (formikRef.current) {
                      await onSubmit(
                        formikRef.current.values,
                        formikRef.current.setSubmitting
                      );
                    }
                  }}
                />
              </View>
            </FormBody>
          );
        }}
      </Form>
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    descriptionText: {marginTop: 16},
    topContainer: {marginTop: 32, marginBottom: 24},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    inputContainer: {
      marginBottom: 20,
    },
    headerStyle: {paddingTop: 0},
    headerLeftIcon: {paddingVertical: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });
