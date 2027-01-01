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

export const EditDay = (): React.Node => {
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
    topupsData,
  } = state;

  const {frequency, recurringDate, recurringDay} = schedule;

  const sliderRef = React.useRef<SliderRefProps>(null);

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

  const onValueChange = (value: string) => {
    const data = {
      recurringDate: '',
      recurringDay: '',
    };
    if (topupsData?.frequency === 'WEEKLY') {
      data.recurringDay = value;
    } else if (topupsData?.frequency === 'MONTHLY') {
      data.recurringDate = value;
    }
    setSchedule({...schedule, ...data});
  };

  const CustomInput = React.useCallback(
    (inputProps: SelectInputProps) => {
      return (
        <SelectInput
          {...getTestId('SelectInput.2e04f5c6-f354-4640-97b5-a714ef5f9463')}
          {...inputProps}
          onValueChange={onValueChange}
          searchPlaceholder={t('Search.Placeholder1')}
          type="native"
          modalHeight={850}
          style={{marginTop: 20}}
          header={t('FamilyW.Dura2.Label2')}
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
      {...getTestId('PageContainer.92719d95-5da4-4e99-8ded-10c0c33a709f')}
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
        {...getTestId('View.ac0d22c3-9b41-4be7-aaf5-904a94c15893')}
        style={styles.subContainer}>
        <Form
          {...getTestId('Form.0c416c4f-6274-4b44-9da5-85b3728e3784')}
          innerRef={formikRef}
          initialValues={{
            recurringDate,
            recurringDay,
          }}
          onSubmit={onSubmit}
          validateSchema={Util.FormValidations.KYC}>
          {({values, setFieldValue}) => (
            <FormBody
              {...getTestId('FormBody.76f91fe9-bd66-494b-b2f9-86e0e7b86434')}
              handleKeyboard={true}
              withPagePadding={false}
              backgroundColor={AppStylesV2.background_default}>
              <Text
                {...getTestId('Text.0d5eb5da-c110-4e22-89fb-e3e9b334a1c9')}
                size="24"
                weight="regular">
                {t('FamilyW.Schedule.Section')}
              </Text>

              <Field
                {...getTestId('Field.1c0bb395-6c64-4163-8c6a-6e6c49fc59a5')}
                name={frequency === '2' ? 'recurringDay' : 'recurringDate'}
                label={t('FamilyW.Dura2.Label2')}
                component={CustomInput}
                options={
                  frequency === '2'
                    ? Util.Constants.AUTO_TOPUP_WEEK_DAYS
                    : autoTopupMonthDays
                }
                disabled={formikRef.current?.isSubmitting}
              />
            </FormBody>
          )}
        </Form>

        <View
          {...getTestId('View.43cdbd70-47c7-4878-9eba-2ebb774d2fb4')}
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
