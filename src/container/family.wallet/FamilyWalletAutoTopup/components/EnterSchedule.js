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

export const EnterSchedule = (): React.Node => {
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
    autoTopupMonthDays,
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

  const CustomFrequencyInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      const onFrequencyChange = (value: string) => {
        setSchedule((items) => {
          let data = {...items, frequency: value};
          if (value !== frequency) {
            data = {...data, recurringDate: '', recurringDay: ''};
          }
          return data;
        });
      };

      return (
        <SelectInput
          {...getTestId('SelectInput.25f57b90-2cbd-482c-88eb-2131ca666321')}
          {...inputProps}
          onValueChange={onFrequencyChange}
          searchPlaceholder={t('Search.Placeholder1')}
          type="native"
          modalHeight={350}
          style={{marginTop: 20}}
          header={t('FamilyW.Duration.Title')}
          sliderSheet={{maxHeight: 350, snapPoint: 350}}
        />
      );
    },
    [t, setSchedule]
  );

  const CustomTimeInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      return (
        <SelectInput
          {...getTestId('SelectInput.3383b48a-6c4c-4e92-a395-6e937cf73bdd')}
          {...inputProps}
          onValueChange={(value) =>
            setSchedule((items) => ({...items, time: value}))
          }
          searchPlaceholder={t('Search.Placeholder1')}
          type="native"
          modalHeight={350}
          style={{marginTop: 20}}
          header={t('FamilyW.Dura2.Label3')}
          sliderSheet={{maxHeight: 350, snapPoint: 350}}
        />
      );
    },
    [t, setSchedule]
  );

  const CustomWeeklyInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      return (
        <SelectInput
          {...getTestId('SelectInput.c52bbf9f-0299-456a-a3e7-1b1c04397234')}
          {...inputProps}
          onValueChange={(value) =>
            setSchedule((items) => ({
              ...items,
              recurringDay: value,
              recurringDate: '',
            }))
          }
          style={{marginTop: 20}}
          searchPlaceholder={t('Search.Placeholder1')}
          type="native"
          header={t('FamilyW.Dura2.Label2')}
        />
      );
    },
    [t, setSchedule]
  );

  const CustomMonthlyInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      return (
        <SelectInput
          {...getTestId('SelectInput.715690be-79c1-4891-9ac5-8c4bb93d3cee')}
          {...inputProps}
          onValueChange={(value) =>
            setSchedule((items) => ({
              ...items,
              recurringDate: value,
              recurringDay: '',
            }))
          }
          style={{marginTop: 20}}
          dropDownItemStyle={{paddingBottom: 50}}
          searchPlaceholder={t('Search.Placeholder1')}
          type="native"
          header={t('FamilyW.Dura2.Label2')}
        />
      );
    },
    [t, setSchedule]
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

  const isDisabled = React.useMemo(() => {
    /* case 1 where the user has not selected any frequency */
    if (!schedule.frequency) {
      return true;
    }

    /* case 2 where the user has selected daily frequency but hasn't selected any time */
    if (schedule.frequency === '1' && !schedule.time) {
      return true;
    }

    /* case 3 where the user has selected weekly frequency */
    if (schedule.frequency === '2') {
      /* case 3.1 where the user hasn't selected any time */
      if (!schedule.time) {
        return true;
      }
      /* case 3.2 where the user hasn't selected any recurring day */
      if (!schedule.recurringDay) {
        return true;
      }
    }

    /* case 4 where the user has selected monthly frequency */
    if (schedule.frequency === '3') {
      /* case 4.1 where the user hasn't selected any time */
      if (!schedule.time) {
        return true;
      }
      /* case 4.2 where the user hasn't selected any recurring day */
      if (!schedule.recurringDate) {
        return true;
      }
    }

    return false;
  }, [
    schedule.frequency,
    schedule.time,
    schedule.recurringDate,
    schedule.recurringDay,
  ]);

  return (
    <PageContainer
      {...getTestId('PageContainer.c622ffaf-c8f6-4c14-b032-f3d6aafda104')}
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
        {...getTestId('View.5e80e0ec-47e9-4bb0-9568-3bbed0d69b07')}
        style={styles.subContainer}>
        <Form
          {...getTestId('Form.361847d6-fbce-41ab-a843-3ad673e64f82')}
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
              {...getTestId('FormBody.57cfb9c0-74b7-4a2f-9b7b-beef36fdac3e')}
              handleKeyboard={true}
              withPagePadding={false}
              backgroundColor={AppStylesV2.background_default}>
              <Text
                {...getTestId('Text.398e6738-7fcb-4a53-b76b-5054c34ff4bd')}
                size="24"
                weight="regular">
                {t('FamilyW.Schedule.Section')}
              </Text>

              <Field
                {...getTestId('Field.c1aa2bc1-ea99-4d08-889a-5ee49e059b5d')}
                name="frequency"
                label={t('EditAutoTopup.Schedule.Label')}
                component={CustomFrequencyInput}
                options={Util.Constants.AUTO_TOPUP_FREQUENCY}
                disabled={formikRef.current?.isSubmitting}
              />

              {frequency === '2' ? (
                <Field
                  {...getTestId('Field.dc380260-8e13-4edf-b5b7-7b44f887576a')}
                  name="recurringDay"
                  label={t('FamilyW.Dura2.Label2')}
                  component={CustomWeeklyInput}
                  options={Util.Constants.AUTO_TOPUP_WEEK_DAYS}
                  disabled={formikRef.current?.isSubmitting}
                />
              ) : null}
              {frequency === '3' ? (
                <Field
                  {...getTestId('Field.edb349fe-b5b7-4d2a-aa60-c11ade16fa02')}
                  name="recurringDate"
                  label={t('FamilyW.Dura2.Label2')}
                  component={CustomMonthlyInput}
                  options={autoTopupMonthDays}
                  disabled={formikRef.current?.isSubmitting}
                />
              ) : null}
              {(!doesAutoTopupExist && frequency) ||
              (doesAutoTopupExist && frequency && frequency !== '1') ? (
                <Field
                  {...getTestId('Field.9d6abf6a-459a-4cf9-8bfb-a84ffd9c8aef')}
                  name="time"
                  label={t('FamilyW.Dura2.Label3')}
                  component={CustomTimeInput}
                  options={Util.Constants.AUTO_TOPUP_TIME}
                  disabled={formikRef.current?.isSubmitting}
                />
              ) : null}
            </FormBody>
          )}
        </Form>

        <View
          {...getTestId('View.47902f50-3a1f-40d5-935f-17a06a890902')}
          style={styles.bottomContainer}>
          <Button
            label={t('General.Next')}
            action={() => setActiveStep(activeStep + 1)}
            disabled={submitting || isDisabled}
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
