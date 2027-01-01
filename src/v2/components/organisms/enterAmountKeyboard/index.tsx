import React, {forwardRef} from 'react';
import {View, StyleProp, ViewStyle} from 'react-native';
import SoftKeyboard, {ISoftKeyboardRef} from '../../molecules/softKeyboard';
import SuggestedAmounts from '../../molecules/suggestedAmounts';
import useController, {IEnterAmountKeyboardController} from './controller';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import {useTheme} from 'src/Theme/useTheme';

export interface IEnterAmountKeyboardProps {
  onTextChange?: (value: string) => void;
  initialValue?: string;
  withDot?: boolean;
  maxLength?: number;
  suggestedAmounts?: Array<string | number>;
  showSuggestedAmounts?: boolean;
  showSoftKeyboard?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

export interface IEnterAmountKeyboardRef {
  clear: () => void;
  setValue: (value: string) => void;
  getValue: () => string;
}

const EnterAmountKeyboard = forwardRef<
  IEnterAmountKeyboardRef,
  IEnterAmountKeyboardProps
>((props, ref) => {
  const {
    onTextChange,
    initialValue = '',
    withDot = true,
    maxLength = 10,
    suggestedAmounts = [],
    showSuggestedAmounts = true,
    showSoftKeyboard = true,
    containerStyle,
    disabled = false,
  } = props;
  const {AppStylesV2} = useTheme();

  const style = useStyle(styles);
  const controller: IEnterAmountKeyboardController = useController({
    onTextChange,
    initialValue,
  });

  // Expose ref methods
  React.useImperativeHandle(ref, () => ({
    clear: controller.clear,
    setValue: controller.setValue,
    getValue: controller.getValue,
  }));

  return (
    <View style={[style.container, containerStyle]}>
      {showSuggestedAmounts && suggestedAmounts.length > 0 && (
        <SuggestedAmounts
          amounts={suggestedAmounts}
          onSelect={controller.handleSuggestedAmountSelect}
          color={AppStylesV2.content_body}
        />
      )}

      {showSoftKeyboard && (
        <SoftKeyboard
          ref={controller.softKeyboardRef}
          onTextChange={controller.handleValueChange}
          initialValue={initialValue}
          withDot={withDot}
          maxLength={maxLength}
          disabled={disabled}
        />
      )}
    </View>
  );
});

export default React.memo(EnterAmountKeyboard);
