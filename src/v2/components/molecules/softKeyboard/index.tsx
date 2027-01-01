import React, {useImperativeHandle, forwardRef} from 'react';
import {
  View,
  FlatList,
  StyleProp,
  ViewStyle,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import useController from './controller';
import Text from '../../atoms/text';
import Icon from '../../atoms/media/icon';

export interface ISoftKeyboardProps {
  onTextChange?: (value: string) => void;
  initialValue?: string;
  withDot?: boolean;
  maxLength?: number;
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

export interface ISoftKeyboardRef {
  clear: () => void;
  setValue: (value: string) => void;
  getValue: () => string;
}

const SoftKeyboard = forwardRef<ISoftKeyboardRef, ISoftKeyboardProps>(
  (props, ref) => {
    const {
      onTextChange,
      initialValue = '',
      withDot = true,
      maxLength = 10,
      containerStyle,
      disabled = false,
    } = props;

    const style = useStyle(styles);
    const controller = useController({
      onTextChange,
      initialValue,
      withDot,
      maxLength,
      disabled,
    });

    // Forward ref methods
    useImperativeHandle(ref, () => ({
      clear: () => {
        controller.value.current = '';
        controller.setDisplayValue('');
        onTextChange?.('');
      },
      setValue: (newValue: string) => {
        controller.value.current = newValue;
        controller.setDisplayValue(newValue);
        onTextChange?.(newValue);
      },
      getValue: () => controller.value.current,
    }));

    const numbers = [
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      '.',
      '0',
      'del',
    ];

    const RenderKey = ({item}: {item: string}) => {
      return (
        <TouchableOpacity
          onPress={() => controller.handleKeyPress(item)}
          style={style.keyboardButton}>
          {item !== 'del' ? (
            <Text label={item} textSize="XXL" />
          ) : (
            <Icon name="crossMarkOutlinedArrow" height={24} width={24} fill={style.iconColor} />
          )}
        </TouchableOpacity>
      );
    };

    return (
      <View style={[style.containerStyle, containerStyle]}>
        <FlatList
          data={numbers}
          numColumns={3}
          columnWrapperStyle={style.columnWrapper}
          renderItem={({item}) => <RenderKey item={item} />}
          keyExtractor={(item) => item}
          scrollEnabled={false}
        />
      </View>
    );
  }
);

export default React.memo(SoftKeyboard);
