// @flow

import getTestId from 'urpay/utils/getTestId';
import {StackActions, useNavigation} from '@react-navigation/core';
import type {FamilyWalletAutoTopupSchedule} from '../types';

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import type {SelectInputProps} from '../../../../components/InputFieldsV2/SelectInput';
import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import PageContainer from '../../../../components/PageContainer';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {Dimensions, StyleSheet, View} from 'react-native';
import {Form} from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import {Util} from '../../../../util';
import Text from '../../../../components/TextV2';
import {Field} from 'formik';
import Button from '../../../../components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const EditTime = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const navigation = useNavigation();
  const {t} = useTranslation();
  const state =
    React.useContext<FamilyWalletAutoTopupContext>(MultiStepFlowContext);

  const {
    submitting,
    setSubmitting,
    setActiveStep,
    schedule,
    setSchedule,
    activeStep,
    doesAutoTopupExist,
  } = state;

  const {frequency, time, recurringDate, recurringDay} = schedule;

  const sliderRef = React.useRef<SliderRefProps>(null);

  const [isFirstTimeTyping, setFirstTimeTyping] = React.useState(true);

  const formikRef = React.useRef(null);

  const rightIcon = {
    icon: 'Cancel',
    action: () =>
      doesAutoTopupExist
        ? setActiveStep(0)
        : navigation.dispatch(StackActions.pop(1)),
  };

  const leftIcon = React.useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: () => setActiveStep(0),
      size: 16,
    }),
    [setActiveStep]
  );

  const onTimeChange = (value: string) =>
    setSchedule((item) => ({...schedule, time: value}));

  const CustomTimeInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      return (
        <SelectInput
          {...getTestId('SelectInput.711a27f9-7527-412c-ae21-712cb461d78c')}
          {...inputProps}
          onValueChange={onTimeChange}
          searchPlaceholder={t('Search.Placeholder1')}
          type="native"
          modalHeight={350}
          style={{marginTop: 20}}
          header={t('FamilyW.Dura2.Label3')}
          sliderSheet={{maxHeight: 350, snapPoint: 350}}
        />
      );
    },
    [t]
  );

  const onSubmit = React.useCallback(
    async (
      values: FamilyWalletAutoTopupSchedule,
      actions: {setSubmitting: (value: boolean) => void}
    ) => {
      setActiveStep(activeStep + 1);
    },
    [setActiveStep, activeStep]
  );

  return (
    <PageContainer
      {...getTestId('PageContainer.875bbfb8-9fac-4d1a-8ca5-4dfc03510497')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        leftIcon={doesAutoTopupExist ? undefined : leftIcon}
        rightIcon={[rightIcon]}
        headerText={t(
          doesAutoTopupExist
            ? 'EditAutoTopup.Schedule.Header'
            : 'FamilyW.AutoSch.Header'
        )}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />

      <View
        {...getTestId('View.025210e4-50ae-4b3b-9678-dce8a4db4aa3')}
        style={styles.subContainer}>
        <Form
          {...getTestId('Form.604e5b7b-7b24-408b-bc0e-079d3d98e212')}
          innerRef={formikRef}
          initialValues={{
            frequency,
            time,
            recurringDate,
            recurringDay,
          }}
          onSubmit={onSubmit}
          validateSchema={Util.FormValidations.KYC}>
          {({values, setFieldValue}) => (
            <FormBody
              {...getTestId('FormBody.2dd766a5-9ec3-4358-bf4d-f6634e10488a')}
              handleKeyboard={true}
              withPagePadding={false}
              backgroundColor={AppStylesV2.background_default}>
              <Text
                {...getTestId('Text.b858389a-da64-4dbe-a77c-8d64cfeedadf')}
                size="24"
                weight="regular">
                {t('FamilyW.Schedule.Section')}
              </Text>

              <Field
                {...getTestId('Field.88ed276b-201f-41be-aad8-6836ccfadeb6')}
                name="time"
                label={t('FamilyW.Dura2.Label3')}
                component={CustomTimeInput}
                options={Util.Constants.AUTO_TOPUP_TIME}
                disabled={formikRef.current?.isSubmitting}
              />
            </FormBody>
          )}
        </Form>

        <View
          {...getTestId('View.39fb47e7-699f-4fe9-8def-cc6a46352352')}
          style={styles.bottomContainer}>
          <Button
            label={t('General.Next')}
            action={() => setActiveStep(activeStep + 1)}
            disabled={submitting || !schedule.time}
            loading={submitting}
          />
        </View>
      </View>
    </PageContainer>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    centerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowView: {flexDirection: 'row', marginTop: 32},
    listItem: {
      backgroundColor: AppStylesV2.background_light,
      padding: 10,
      flex: 1,
      marginHorizontal: 4,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    statusContainer: {
      marginTop: 10,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 8,
      borderRadius: 14,
    },
    subContainer: {
      marginTop: 32,
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    center: {alignItems: 'center'},
    name: {marginTop: 10},
    listStyle: {backgroundColor: AppStylesV2.background_default},
    circle: {
      borderRadius: 42,
      width: 42,
      height: 42,
      backgroundColor: AppStylesV2.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height * 1.5,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
