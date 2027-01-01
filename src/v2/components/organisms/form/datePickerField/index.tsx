import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {FieldProps} from 'formik';
import InputFieldHint from '../../../atoms/inputFieldHint';
import {FIELD_STATE_TYPES} from '../../../atoms/inputField/constants';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CustomDatePicker, {
  CustomDatePickerProps,
  CustomDatePickerRef,
} from '../../../molecules/customDatePicker';
import { DatePickerMode } from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';

export interface DatePickerFieldProps
  extends Omit<CustomDatePickerProps, 'onChange' | 'initialStartDate'>,
    FieldProps<any> {
  style?: StyleProp<ViewStyle>;
}

const DatePickerField = forwardRef<CustomDatePickerRef, DatePickerFieldProps>(
  (
    {
      field: {name, value},
      form: {setFieldValue, setFieldTouched, errors, touched},
      style,
      parentError,
      ...customDatePickerProps
    },
    ref
  ) => {
    const viewStyle = useStyle(styles);

    //pass type any cause when i pass IFlexablePickerOnClick getting error
    const handleChange = useCallback(
      (newDate: any) => {
        const isNumberPicker =
          customDatePickerProps.mode === DatePickerMode.NUMBER_PICKER;
        const dateValue = isNumberPicker
          ? newDate?.selectedDay ?? null
          : (newDate as any)?.startDate ?? null;
 
        setFieldValue(name, dateValue);
        setFieldTouched(name, true, false);
      },
      [name, setFieldValue, setFieldTouched, customDatePickerProps.mode]
    );

    const hasError = useMemo(
      () => Boolean(touched?.[name] && errors?.[name]) || parentError,
      [touched, errors, name]
    );

    const errorMessage = useMemo(() => {
      if (hasError) {
        const error = errors[name]?.toString() || parentError;
        return error;
      }
      return '';
    }, [hasError, errors, name]);

    return (
      <View>
        <CustomDatePicker
          {...customDatePickerProps}
          onChange={handleChange}
          initialDate={value instanceof Date ? value : undefined}
          initialNumber={
            customDatePickerProps.mode === DatePickerMode.NUMBER_PICKER
              ? (typeof value === 'number' && value) ||
                (typeof value === 'string' ? parseInt(value, 10) || undefined : undefined) ||
                customDatePickerProps.initialNumber
              : customDatePickerProps.initialNumber
          }
          style={{margin: 0}}
        />
        {hasError && (
          <View style={viewStyle.hintContainer}>
            <InputFieldHint
              type={FIELD_STATE_TYPES.ERROR}
              label={errorMessage ?? ''}
            />
          </View>
        )}
      </View>
    );
  }
);

export default React.memo(DatePickerField);
