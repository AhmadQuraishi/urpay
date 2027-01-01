import React, {
  useEffect,
  useRef,
  useState,
  useImperativeHandle,
  useMemo,
} from 'react';
import {Animated} from 'react-native';
import {CustomDatePickerProps} from '.';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {
  SharedStyles,
  StyleFieldBasedOnProps,
} from 'src/components/InputFieldsV2/_sharedStyle';
import {DatePickerMode} from './flexiblePicker/utils/enum';
import {DateFunctions} from './flexiblePicker/utils/functions';
import {FIELD_STATE_TYPES} from "src/v2/components/atoms/inputField/constants.ts";

const useController = (props: CustomDatePickerProps) => {
  const [show, setShow] = useState(false);
  const SharedStyle = useStyle(SharedStyles);
  const {AppStylesV2} = useTheme();

  const [selectedValue, setSelectedValue] = useState<
    | {
        selectedDay?: number;
        startDate?: Date;
        endDate?: Date;
        startDateFormatted?: string;
        endDateFormatted?: string;
      }
    | undefined
  >(undefined);

  const moveText = useRef(new Animated.Value(0)).current;

  const InputStyle = () =>
    StyleFieldBasedOnProps(show, false, !!props.disabled, SharedStyle);

  const moveTextTop = () => {
    Animated.timing(moveText, {
      toValue: 1,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const moveTextBottom = () => {
    Animated.timing(moveText, {
      toValue: 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const isInvalid = useMemo(
      () => Boolean(props.errorMsg && selectedValue),
      [props.errorMsg, selectedValue]
  );

  const hintData = useMemo(() => {
    if (isInvalid && props.errorMsg) {
      return {
        msg: props.errorMsg,
        type: FIELD_STATE_TYPES.ERROR,
      };
    }
    if (props.successMsg && selectedValue && !isInvalid) {
      return {
        msg: props.successMsg,
        type: FIELD_STATE_TYPES.SUCCESS,
      };
    }
    if (props.hintMsg) {
      return {
        msg: props.hintMsg,
        type: FIELD_STATE_TYPES.DEFAULT,
      };
    }
    return null;
  }, [
    isInvalid,
    props.errorMsg,
    props.successMsg,
    selectedValue,
    props.hintMsg,
  ]);

  useEffect(() => {
    if (selectedValue) {
      moveTextTop();
    } else {
      moveTextBottom();
    }
  }, [selectedValue]);

  useEffect(() => {
    if (props.mode === DatePickerMode.NUMBER_PICKER) {
      const parsedNumber =
        typeof props.initialNumber === 'number'
          ? props.initialNumber
          : undefined;

      if (parsedNumber != null) {
        setSelectedValue((prev) =>
          prev?.selectedDay === parsedNumber
            ? prev
            : {
                selectedDay: parsedNumber,
              }
        );
      } else if (selectedValue?.selectedDay != null && parsedNumber == null) {
        setSelectedValue(undefined);
      }
      return;
    }

    if (props.withRange) {
      if (props.initialStartDate || props.initialEndDate) {
        const formatted = DateFunctions.formatDates(
          props.mode,
          props.isHijri,
          props.initialStartDate,
          props.initialEndDate,
          props.format
        );
        setSelectedValue(formatted);
      }
    } else if (props.initialDate) {
      const formatted = DateFunctions.formatDates(
        props.mode,
        props.isHijri,
        props.initialDate,
        undefined,
        props.format
      );
      setSelectedValue(formatted);
    } else if (selectedValue) {
      setSelectedValue(undefined);
    }
  }, [
    props.initialNumber,
    props.initialDate,
    props.initialStartDate,
    props.initialEndDate,
    props.mode,
    props.isHijri,
    props.withRange,
    props.format,
  ]);

  const animatedLabelStyle = {
    transform: [
      {
        translateY: moveText.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -5],
        }),
      },
    ],
    color: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [AppStylesV2.content_heading, AppStylesV2.content_paragraph],
    }),
    fontSize: moveText.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 10],
    }),
  };

  const showDatepicker = () => {
    setShow(true);
  };

  const handleSelectedText = (): string => {
    if (props.mode === DatePickerMode.NUMBER_PICKER) {
      return `${selectedValue?.selectedDay || 1}`;
    }
    if (props.withRange) {
      return `${selectedValue?.startDateFormatted} - ${selectedValue?.endDateFormatted}`;
    }
    return selectedValue?.startDateFormatted || '';
  };

  return {
    hintData,
    selectedValue,
    show,
    SharedStyle,
    animatedLabelStyle,
    isInvalid,
    AppStylesV2,
    setShow,
    setSelectedValue,
    handleSelectedText,
    InputStyle,
    showDatepicker,
    moveTextBottom,
  };
};

export default useController;
 