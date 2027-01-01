import {useEffect, useRef, useState, useImperativeHandle} from 'react';
import {StyleFieldBasedOnProps} from '../_sharedStyle';
import {Animated} from 'react-native';
import {DatePickerMode} from 'src/components/flexiblePicker/utils/enum';
import {CustomDatePickerProps} from '.';
import {SharedStyles} from '../_sharedStyle';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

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

  useEffect(() => {
    if (selectedValue) moveTextTop();
    else moveTextBottom();
  }, [selectedValue]);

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
    if (props.mode === DatePickerMode.NUMBER_PICKER)
      return `${selectedValue?.selectedDay || 1}`;
    if (props.withRange)
      return `${selectedValue?.startDateFormatted} - ${selectedValue?.endDateFormatted}`;
    return selectedValue?.startDateFormatted || '';
  };

  return {
    selectedValue,
    show,
    SharedStyle,
    animatedLabelStyle,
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
