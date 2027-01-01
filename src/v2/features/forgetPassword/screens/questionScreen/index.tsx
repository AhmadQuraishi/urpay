import React, {useMemo} from 'react';
import {View} from 'react-native';
import {useQuestionController} from './useController';
import {useStyle} from 'src/Theme/useStyle';
import {style} from './styles';
import CustomDatePicker from 'src/v2/components/molecules/customDatePicker';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {DatePickerMode} from 'src/components/flexiblePicker/utils/enum';
import Screen from 'src/v2/components/templates/screens/screen';

const QuestionScreen: React.FC = () => {
  const viewStyle = useStyle(style);
  const {
    submitting,
    dateInHijri,
    setDateInHijri,
    date,
    handleDateChange,
    handleSubmit,
  } = useQuestionController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH' as const,
      headerLabel: {key: 'general.dateOfBirth'},
      subTitleLabel: {key: 'LoginReg.Birthdate.Description'},
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: handleSubmit,
        loading: submitting,
        disabled: !date || submitting,
      },
    }),
    [handleSubmit, submitting, date]
  );

  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={viewStyle.container}>
        <CustomDatePicker
          key={`date-picker-${dateInHijri ? 'hijri' : 'gregorian'}`}
          label={{key: 'LoginReg.Birthdate.Label1'}}
          onChange={handleDateChange as any}
          withRange={false}
          isHijri={dateInHijri}
          mode={DatePickerMode.DAY_MONTH_YEAR}
          initialDate={date ? new Date(date) : undefined}
        />
        <SwitchButton
          style={viewStyle.toggleRow}
          label={{key: 'LoginReg.Birthdate.Toggle1'}}
          value={dateInHijri}
          onValueChange={setDateInHijri}
        />
      </View>
    </Screen>
  );
};

export default QuestionScreen;
