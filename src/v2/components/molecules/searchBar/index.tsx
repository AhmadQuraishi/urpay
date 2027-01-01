import React, {useCallback, useRef, useState} from 'react';
import {View, ViewStyle} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Icon, {IIconProps} from '../../atoms/media/icon';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Button from '../../atoms/button';
import InputField, {InputFieldRef} from '../../atoms/inputField';
import Card from '../../atoms/card';

export interface ISearchBarProps {
  placeholderKey?: string;
  onCancel?: () => void;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  rightIcon?: Partial<IIconProps>;
  onRightIcon?: () => void;
  onSearchChange?: (text: string) => void;
  onPress?: () => void
  editable?: boolean
}

const DEBOUNCE_DELAY = 512;
const DEFAULT_RIGHT_ICON: Partial<IIconProps> = {width: 20, height: 20};

const SearchBar: React.FC<ISearchBarProps> = ({
  placeholderKey = 'transactions.search',
  style,
  contentStyle,
  onCancel,
  rightIcon,
  onRightIcon,
  onSearchChange,
  editable,
  onPress
}) => {
  const viewStyle = useStyle(styles);
  const inputFieldRef = useRef<InputFieldRef>(null);
  const [input, setInput] = useState('');
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  const handleClear = useCallback(() => {
    inputFieldRef.current?.clear();

    setTimeout(() => {
      inputFieldRef.current?.blur();
    }, 0);
  }, [onSearchChange]);

  const handleCancel = useCallback(() => {
    handleClear();
    onCancel?.();
  }, [handleClear, onCancel]);

  const handleChange = useCallback(
    (text: string) => {
      if (text === input) return; // ignore if same text
      setInput(text);

      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }

      debounceTimer.current = setTimeout(() => {
        onSearchChange?.(text);
      }, DEBOUNCE_DELAY);
    },
    [input, onSearchChange]
  );

  React.useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const combinedStyle = React.useMemo(() => {
    return [viewStyle.wrapper, style];
  }, [viewStyle.wrapper, style]);

  const combinedContentStyle = React.useMemo(() => {
    return [viewStyle.container, contentStyle];
  }, [viewStyle.container, contentStyle]);

  return (
    <View style={combinedStyle}>
      <View style={combinedContentStyle}>
        <InputField
          ref={inputFieldRef}
          startIconName="discoverNav"
          placeholder={{key: placeholderKey}}
          value={input}
          onTextChange={handleChange}
          inputHeight={48}
          caretHidden={false}
          withAnimation={false}
          editable={editable}
          onPress={onPress}
        />
        {input.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={viewStyle.clearButton}>
            <Icon
              name="close"
              height={16}
              width={16}
              fill={viewStyle.input.iconColor}
            />
          </TouchableOpacity>
        )}
      </View>
      {onCancel && (
        <Button
          onPress={handleCancel}
          label={{key: 'general.cancel'}}
          type="text_action"
          style={viewStyle.cancelButton}
        />
      )}

      {rightIcon && (
        <Card onPress={onRightIcon} style={viewStyle.iconStyle}>
          <Icon fill={viewStyle.input.color} name={'FilterII'} {...DEFAULT_RIGHT_ICON} {...rightIcon} />
        </Card>
      )}
    </View>
  );
};

export default React.memo(SearchBar);
