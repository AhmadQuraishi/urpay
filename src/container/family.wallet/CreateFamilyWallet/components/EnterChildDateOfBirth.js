// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import momentH from 'moment-hijri';
import moment from 'moment';
import {SetToast} from 'urpay/redux/redux.actions';
import {dateFormatting} from '../../../updateBirthDate/functions/dateFormatting';
import PageContainer from '../../../../components/PageContainer';
import {AppHeader} from '../../../../components/AppHeaderV2';
import KeyboardAvoidingView from '../../../../components/KeyboardAvoidingView';
import {Util} from 'urpay/utils';
import Icon from '../../../../components/IconsV2';
import {TextInputField} from '../../../../components/InputFieldsV2';
import {expiryDateFormatter} from '../../../updateBirthDate/functions/expiryDateFormatter';
import {DatePicker} from '../../../../components/InputFieldsV2/datePicker';
import Button from '../../../../components/ButtonV2';
import Text from '../../../../components/TextV2';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const BIRTH_DATE_LENGTH = 10;

type Props = {
  onSubmit: (date: string, isHijri: boolean) => void | Promise<void>,
};

export const EnterChildDateOfBirth = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const [withFocus, setWithFocus] = React.useState(false);
  const [invalidValue, setInvalidValue] = React.useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const state =
    React.useContext<CreateFamilyWalletContext>(MultiStepFlowContext);

  const {
    submitting,
    setSubmitting,
    childDateOfBirth,
    setChildDateOfBirth,
    setActiveStep,
    childIdNumber,
  } = state;

  const isNational = React.useMemo(
    () => Util.Functions.ValidateSaudiID(childIdNumber) === '1',
    [childIdNumber]
  );

  const onFocusOut = React.useCallback((value: string) => {
    setInvalidValue(value.length < BIRTH_DATE_LENGTH);
  }, []);

  const onChangeInput = React.useCallback((value: string) => {
    setChildDateOfBirth(value);
  }, []);

  React.useEffect(() => {
    setTimeout(() => setWithFocus(true), 750);
  }, []);

  const leftIcon = React.useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: () => setActiveStep(1),
      size: 16,
      style:
        i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
    }),
    [setActiveStep, i18n.language]
  );

  // const onChangeSwitch = React.useCallback((value: boolean) => {
  //   setChildDateOfBirth(null);
  //   setIsHijri(value);
  // }, []);

  const onSubmit = React.useCallback(async () => {
    if (!childDateOfBirth) {
      dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      return;
    }
    const validYears = moment().subtract(6, 'years');
    const validYears2 = moment().subtract(100, 'years');

    if (isNational) {
      const HijriDOB = momentH(
        dateFormatting(childDateOfBirth, isNational),
        'iDD.iMM.iYYYY'
      );
      if (!HijriDOB.isValid()) {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      } else if (
        validYears.isAfter(HijriDOB) &&
        validYears2.isBefore(HijriDOB)
      ) {
        props.onSubmit(
          Util.Functions.ConvertDigitsToArabic(
            dateFormatting(childDateOfBirth, isNational)
          ),
          isNational
        );
      } else if (!validYears.isAfter(HijriDOB)) {
        dispatch(SetToast(t('user.dateOfBirth.lessThan6'), 'danger'));
      } else {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      }
    } else {
      const dateOfBirth = moment(childDateOfBirth, 'DD.MM.YYYY');
      if (!dateOfBirth.isValid()) {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      } else if (
        validYears.isAfter(dateOfBirth) &&
        validYears2.isBefore(dateOfBirth)
      ) {
        props.onSubmit(
          Util.Functions.ConvertDigitsToArabic(childDateOfBirth),
          isNational
        );
      } else if (!validYears.isAfter(dateOfBirth)) {
        dispatch(SetToast(t('user.dateOfBirth.lessThan6'), 'danger'));
      } else {
        dispatch(SetToast(t('user.dateOfBirth.invalid'), 'danger'));
      }
    }
  }, [isNational, childDateOfBirth]);

  const disabled = React.useMemo(() => {
    let state =
      submitting ||
      Number(childDateOfBirth?.length) < BIRTH_DATE_LENGTH ||
      !childDateOfBirth;

    if (isNational) {
      state = state || !momentH(childDateOfBirth, 'iDD.iMM.iYYYY').isValid();
    } else {
      state = state || !moment(childDateOfBirth, 'DD.MM.YYYY').isValid();
    }
    return state;
  }, [submitting, childDateOfBirth, isNational]);

  return (
    <PageContainer
      {...getTestId('PageContainer.dac6145d-9c68-44e1-ba4d-8da16ba0b480')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      style={styles.container}>
      <AppHeader
        leftIcon={leftIcon}
        headerText={t('FamilyWallet.CildId.Header')}
        headerTextStyle={styles.headerTextStyle}
        style={styles.headerStyle}
      />

      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.afb5bd66-15fa-469f-b80d-39bf407e492b'
        )}
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View
          {...getTestId('View.1ef36437-5779-419e-81cb-4c51c4535599')}
          style={styles.mainContainer}>
          <View
            {...getTestId('View.996df6b8-e9d7-424f-809c-a5007fa8218f')}
            style={styles.row}>
            <Text
              {...getTestId('Text.258ac2c6-a56c-4103-a781-4054cf09afac')}
              size="24"
              weight="regular"
              color={AppStylesV2.content_heading}>
              {t('FamilyWallet.ChildDate.Section')}
            </Text>
            <View
              {...getTestId('View.8675e941-69b9-4181-8e70-f11535f926ab')}
              style={styles.stepperContainer}>
              <Text
                {...getTestId('Text.4b768ad6-3cd1-4976-a318-8931efbfc1cd')}
                size="14"
                weight="light"
                color={AppStylesV2.content_heading}
                style={styles.stepperText}>
                {t('FamilyWallet.ChildId.Hint3')}
              </Text>
              <Icon
                {...getTestId('Icon.49f69bf3-d656-426e-a4fc-4a5362050e43')}
                name="stageCircle"
                width={32}
                height={32}
              />
            </View>
          </View>

          <Text
            {...getTestId('Text.22c9e5ed-162e-4d89-9743-df9decd22a42')}
            size="14"
            weight="light"
            color={AppStylesV2.content_heading}
            style={styles.description}>
            {t(
              isNational
                ? 'FamilyWallet.KidHijri.Description'
                : 'FamilyWallet.ChildDate.Description'
            )}
          </Text>

          {isNational ? (
            <TextInputField
              {...getTestId(
                'TextInputField.9218900e-a12c-4603-9638-e8aceeb8f18f'
              )}
              maxLength={BIRTH_DATE_LENGTH}
              placeholder="DD.MM.YYYY"
              value={childDateOfBirth ? childDateOfBirth : ''}
              label={t('LoginReg.Birthdate.Label1')}
              inputContainerStyle={styles.inputStyle}
              onChange={onChangeInput}
              onFocusOut={onFocusOut}
              withFocus={withFocus}
              fieldFormatter={expiryDateFormatter}
              type="number"
              keyboardType="number-pad"
              returnKeyType="done"
            />
          ) : (
            <DatePicker
              {...getTestId('DatePicker.ce217ede-2a38-497d-aa1a-1275a6f892da')}
              placeholder=""
              label={t('LoginReg.Birthdate.Label1')}
              style={styles.datepicker}
              field={
                childDateOfBirth
                  ? {value: moment(childDateOfBirth, 'DD.MM.YYYY').toDate()}
                  : undefined
              }
              onChange={(value) =>
                setChildDateOfBirth(moment(value).format('DD.MM.YYYY'))
              }
              icon="datePicker"
              iconHeight={24}
              iconWidth={24}
              iconFill={AppStylesV2.content_inverted}
              maxAllowed={new Date()}
              validationText={
                invalidValue ? t('errorCodes.E430051') : undefined
              }
            />
          )}

          {/* <View style={styles.row}>
            <Text
{...getTestId('Text.a039e50d-e6e1-438b-8bad-ea509e9e40fd')}
 size="14" style={{marginTop: 10}}>
              {t('SwitchToHijri.Toggle')}
            </Text>
            <Switcher
{...getTestId('Switcher.b140cd77-8ada-4e20-b06c-ad971a724152')}
 value={isHijri} upperFunction={onChangeSwitch} />
          </View> */}

          <View
            {...getTestId('View.069b730b-76e4-49a2-923e-034512e85ef5')}
            style={styles.bottomContainer}>
            <Button
              label={t('Confirm.Button')}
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
    datepicker: {
      width: '100%',
      paddingVertical: AppStylesV2.page_padding,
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
