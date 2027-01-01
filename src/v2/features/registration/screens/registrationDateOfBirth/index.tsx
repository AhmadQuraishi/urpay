import React, {useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import Screen from 'src/v2/components/templates/screens/screen';
import CustomDatePicker from 'src/v2/components/molecules/customDatePicker';
import {DatePickerMode} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';
import {useStyle} from 'src/Theme/useStyle';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import {useController} from './useController';

export const RegistrationDateOfBirth: React.FC = () => {
  const styles = useStyle(style);
  const {
    date,
    isHijri,
    loading,
    DOB,
    isBulkUser,
    hideIcon,
    handleDateChange,
    handleToggleHijri,
    handleCancel,
    validateDate,
  } = useController();

  // Header changes for bulk user ported from v1: src/features/authentication/registration/registrationDateOfBirth.js
  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: hideIcon ? 'POP' : isBulkUser ? 'POP' : 'BOTH',
      onDismiss: hideIcon || isBulkUser ? undefined : handleCancel,
      headerLabel: isBulkUser
        ? {key: 'authentication.login'}
        : {key: 'general.dateOfBirth'},
      subTitleLabel: !!DOB
        ? {key: 'LoginReg.InfoQ.Placehoder'}
        : {key: 'LoginReg.Birthdate.Description'},
      stepsProps: isBulkUser
        ? undefined
        : !!DOB
          ? undefined
          : {
              steps: 5,
              currentStep: 3,
            },
    }),
    [DOB, validateDate, loading, date, handleCancel, isBulkUser, hideIcon]
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: validateDate,
        loading: loading,
        disabled: date === undefined || loading,
      },
    }),
    [DOB, validateDate, loading, date]
  );

  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={styles.container}>
        <CustomDatePicker
          key={`date-picker-${isHijri ? 'hijri' : 'gregorian'}`}
          label={{key: 'LoginReg.Birthdate.Label1'}}
          onChange={handleDateChange}
          withRange={false}
          isHijri={isHijri}
          mode={DatePickerMode.DAY_MONTH_YEAR}
          initialDate={date ? new Date(date) : undefined}
        />
        <SwitchButton
          style={styles.toggleRow}
          label={{key: 'LoginReg.Birthdate.Toggle1'}}
          value={isHijri}
          onValueChange={handleToggleHijri}
        />
      </View>
    </Screen>
  );
};

const style = (AppStylesV2: any) =>
  StyleSheet.create({
    container: {
      paddingTop: AppStylesV2.page_padding * 2,
    },
    hijriInput: {
      marginRight: 5,
      width: '100%',
    },
    toggleRow: {
      marginTop: AppStylesV2.page_padding,
    },
  });
