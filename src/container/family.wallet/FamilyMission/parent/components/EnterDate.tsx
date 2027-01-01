import getTestId from 'urpay/utils/getTestId';
import type {FamilyMissionContext} from '../types';

import {StackActions, useNavigation} from '@react-navigation/core';
import moment from 'moment';
import {
  useCallback,
  useContext,
  useMemo,
  type FC,
  useState,
  useEffect,
} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import Button from '../../../../../components/ButtonV2';
import {DatePicker} from '../../../../../components/InputFieldsV2/datePicker';
import KeyboardAvoidingView from '../../../../../components/KeyboardAvoidingView';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../../../../components/PageContainer';
import {SetToast} from '../../../../../redux/redux.actions/setToast';
import {Util} from '../../../../../util';
import Text from '../../../../../components/TextV2';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const DATE_LENGTH = 10;

type Props = {
  onSubmit: (startDate: string, endDate: string) => void | Promise<void>;
};

export const EnterDate: FC<Props> = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const state = useContext<FamilyMissionContext>(MultiStepFlowContext as any);

  const [startDateValue, setStartDateValue] = useState('');
  const [endDateValue, setEndDateValue] = useState('');

  const {submitting, startDate, endDate, setActiveStep} = state;

  useEffect(() => {
    setStartDateValue(startDate);
    setEndDateValue(endDate);
  }, [startDate, endDate]);

  const isStartDateValid = useMemo(
    () => moment(startDateValue, 'DD.MM.YYYY').isValid(),
    [startDateValue]
  );
  const isEndDateValid = useMemo(
    () => moment(endDateValue, 'DD.MM.YYYY').isValid(),
    [endDateValue]
  );

  const leftIcon = useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: () => setActiveStep((step) => step - 1),
      size: 16,
      style:
        i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
    }),
    [setActiveStep, i18n.language]
  );

  const rightIcon = {
    icon: 'Cancel',
    action: () => navigation.dispatch(StackActions.pop(1)),
    fill: AppStylesV2.primary,
    size: 28,
    padding: 2,
  };

  const onSubmit = useCallback(async () => {
    if (!startDateValue || !endDateValue) {
      dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      return;
    }

    const start = moment(startDateValue, 'DD.MM.YYYY');
    const end = moment(endDateValue, 'DD.MM.YYYY');

    if (!start.isValid() || !end.isValid()) {
      dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      return;
    }
    props.onSubmit(
      Util.Functions.ConvertDigitsToArabic(startDateValue),
      Util.Functions.ConvertDigitsToArabic(endDateValue)
    );
  }, [startDateValue, endDateValue]);

  const disabled = useMemo(() => {
    const duration = moment.duration(
      moment(endDateValue, 'DD.MM.YYYY').diff(
        moment(startDateValue, 'DD.MM.YYYY')
      )
    );
    const difference = duration.asHours();

    const state =
      submitting ||
      Number(startDateValue?.length) < DATE_LENGTH ||
      !startDateValue ||
      Number(endDateValue?.length) < DATE_LENGTH ||
      !endDateValue ||
      !isStartDateValid ||
      !isEndDateValid ||
      difference < 24;

    return state;
  }, [
    submitting,
    startDateValue,
    endDateValue,
    isStartDateValid,
    isEndDateValid,
  ]);

  return (
    <PageContainer
      {...getTestId('PageContainer.91a8e926-6e14-4f96-aff0-7a9c59e58fba')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        rightIcon={[rightIcon]}
        leftIcon={leftIcon}
        headerText={t('FW.NewMission.Header') || ''}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />

      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.074eb277-5f4f-4b16-96c0-7f9417a001e6'
        )}
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View
          {...getTestId('View.6ba116d3-6865-4f0f-8959-1148be657668')}
          style={styles.mainContainer}>
          <Text
            {...getTestId('Text.a0bfa722-629f-4b51-8ef0-6d19b3c48147')}
            size="24"
            weight="regular"
            color={AppStylesV2.content_heading}>
            {t('FW.MissionDeadline.Section')}
          </Text>

          <PageSpace
            {...getTestId('PageSpace.22c9623a-2bf6-45fc-911b-22dd8b9e8745')}
            size={40}
          />
          <DatePicker
            {...getTestId('DatePicker.f484c264-f4c9-4abf-a85f-0ff069a15171')}
            placeholder=""
            label={t('FW.MissionDeadline.Label1')}
            field={{
              value: startDateValue
                ? moment(startDateValue, 'DD.MM.YYYY').toDate()
                : null,
            }}
            onChange={(value) => {
              setStartDateValue(
                moment(value).locale('en').format('DD.MM.YYYY')
              );
              setEndDateValue('');
            }}
            icon="datePicker"
            iconHeight={24}
            iconWidth={24}
            iconFill={AppStylesV2.content_inverted}
            minAllowed={new Date()}
            validationText={
              isStartDateValid || !startDateValue
                ? undefined
                : t('errorCodes.E430051') || ''
            }
          />
          <PageSpace
            {...getTestId('PageSpace.f0edc499-1119-4647-9b3c-a15114a49479')}
            size={10}
          />

          <DatePicker
            {...getTestId('DatePicker.ac4105c9-a4ad-40c4-b093-3566376fee10')}
            placeholder=""
            label={t('FW.MissionDeadline.Label2')}
            field={{
              value: endDateValue
                ? moment(endDateValue, 'DD.MM.YYYY').toDate()
                : null,
            }}
            onChange={(value) =>
              setEndDateValue(moment(value).locale('en').format('DD.MM.YYYY'))
            }
            icon="datePicker"
            iconHeight={24}
            iconWidth={24}
            iconFill={AppStylesV2.content_inverted}
            minAllowed={
              startDateValue
                ? moment(startDateValue, 'DD.MM.YYYY').add('1', 'day').toDate()
                : new Date()
            }
            maxAllowed={
              startDateValue
                ? moment(startDateValue, 'DD.MM.YYYY').add('1', 'year').toDate()
                : moment().add('1', 'year').toDate()
            }
            validationText={
              isEndDateValid || !endDateValue
                ? undefined
                : t('errorCodes.E430051') || ''
            }
          />
          <View
            {...getTestId('View.9247fc55-7d54-432e-bdd3-81416c2571b3')}
            style={styles.bottomContainer}>
            <Button
              label={t('General.Next')}
              loading={submitting}
              action={onSubmit}
              disabled={disabled}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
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
    errorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    description: {paddingVertical: AppStylesV2.page_padding},
    inputStyle: {paddingVertical: AppStylesV2.page_padding},
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
  });
