import React, {useState, forwardRef, useMemo} from 'react';
import {View, Platform, Modal} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import moment from 'moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import {useTranslation} from 'react-i18next';
import InputField, {InputFieldRef} from '../../../atoms/inputField';
import styles from './styles';
import {useStyle} from 'src/Theme/useStyle';
import Text from '../../../atoms/text';
import {LabelTranslationType} from 'src/v2/components/atoms/text';

interface ITimePickerFieldProps {
  label: LabelTranslationType;
  form?: any;
  field?: any;
  value?: string;
  disabled?: boolean;
  errorMessage?: string;
  onChange?: (date: Date) => void;
  initialDate?: Date;
}

const TimePickerField = forwardRef<InputFieldRef, ITimePickerFieldProps>(
  (
    {
      label,
      form = null,
      field = null,
      value = '',
      disabled = false,
      errorMessage = '',
      onChange,
      initialDate = new Date(),
    },
    ref
  ) => {
    const {t} = useTranslation();
    const [show, setShow] = useState(false);
    const [date, setDate] = useState<Date | null>(null);
    const viewStyle = useStyle(styles);

    const showTimePicker = () => {
      if (disabled) {
        return;
      }
      setShow(true);
      if (form && Platform.OS !== 'ios') {
        form.setFieldTouched(field.name, true);
      }
    };

    const closeTimePicker = (selectedDate?: Date) => {
      setShow(false);
      if (selectedDate) {
        const formattedDate = moment(selectedDate).locale('en').format('HH:mm');
        setDate(selectedDate);
        if (form) {
          form.setFieldTouched(field.name, true);
          form.setFieldValue(field.name, formattedDate);
        }
        if (typeof onChange === 'function') {
          onChange(selectedDate);
        }
      }
    };

    const handleTimePickerChange = (event: any, selectedDate?: Date) => {
      if (Platform.OS === 'android') {
        closeTimePicker(selectedDate);
      } else if (selectedDate) {
        setDate(selectedDate);
      }
    };

    const displayValue = useMemo(
      () =>
        date
          ? moment(date).locale('en').format('HH:mm')
          : value ||
            (field?.value
              ? moment(field.value).locale('en').format('HH:mm')
              : ''),
      [date, value, field]
    );

    return (
      <View>
        <InputField
          ref={ref}
          placeholder={
            typeof label === 'string'
              ? label
              : t(label.key) || t('general.pleaseSelect')
          }
          value={displayValue}
          disabled={disabled}
          form={form}
          field={field}
          inputHintKey={errorMessage}
          onTextChange={() => {}}
          endIconName="Calendar"
          onFieldPress={showTimePicker}
          editable={false}
        />
        {show && Platform.OS === 'ios' ? (
          <Modal
            transparent={true}
            animationType="slide"
            visible={show}
            onRequestClose={() => closeTimePicker()}>
            <View style={viewStyle.modalContainer}>
              <View style={viewStyle.pickerContainer}>
                <View style={viewStyle.buttonContainer}>
                  <TouchableOpacity onPress={() => closeTimePicker()}>
                    <Text
                      style={viewStyle.buttonText}
                      label={{key: 'general.cancel'}}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => closeTimePicker(date || initialDate)}>
                    <Text
                      style={viewStyle.buttonText}
                      label={{key: 'general.done'}}
                    />
                  </TouchableOpacity>
                </View>
                <DateTimePicker
                  value={date || initialDate}
                  mode="time"
                  is24Hour={true}
                  display="spinner"
                  onChange={handleTimePickerChange}
                />
              </View>
            </View>
          </Modal>
        ) : (
          show && (
            <DateTimePicker
              value={date || initialDate}
              mode="time"
              is24Hour={true}
              display="spinner"
              onChange={handleTimePickerChange}
            />
          )
        )}
      </View>
    );
  }
);

export default React.memo(TimePickerField);
