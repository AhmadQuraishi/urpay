//@flow
import React from 'react';
import {View, TouchableOpacity, FlatList} from 'react-native';
import {Style} from './style';
import Text from '../Text';
import Icon from '../Icons';
import {Util} from 'urpay/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
// import PropTypes from 'prop-types';

type Props = {
  onTextChange: () => void,
  formatter: () => void,
  containerStyle: any,
  numberStyle: any,
  withDot: boolean,
  initialValue: string,
  maxLength?: number,
  FaceIdAction: () => void,
  forceDeleteTrigger?: boolean,
};

export const CostumeKeyboard = React.memo(
  React.forwardRef(({withDot = false, forceDeleteTrigger = false, initialValue = '', maxLength = 10, ...props}: Props, ref) => {
    const {AppStylesV2} = useTheme();
    const [biometric, setBiometric] = React.useState('');
    const [isBioEnabled, setIsBioEnabled] = React.useState(false);
    React.useLayoutEffect(() => {
      if (typeof props.FaceIdAction === 'function') {
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO).then(
          (val) => {
            if (val === 'true') {
              setIsBioEnabled(true);
            }
          }
        );
        getPicture();
      }
    }, []);
    const value = React.useRef(initialValue);
    const numbers = React.useRef([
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
    ]);
    React.useImperativeHandle(ref, () => ({
      clear: () => {
        value.current = '';
      },
      setValue: setValue,
      onChange: onChange,
    }));
    const getPicture = async () => {
      let supported = await Util.Functions.IsFaceIdSupported();
      if (supported === true) {
        setBiometric('LoginFaceId');
      } else {
        setBiometric('LoginFingerPrint');
      }
    };

    const setValue = () => {};

    const onChange = (element) => {
      const {onTextChange, maxLength, forceDeleteTrigger} = props;

      const currentLength = value.current.length;
      const isValueIncludeDot = value.current?.includes('.');

      if (element === '.' && (isValueIncludeDot || currentLength === 0)) {
        return;
      }

      if (forceDeleteTrigger === true) {
        onTextChange('');
      }

      const currentValue = value.current + (element === 'del' ? '' : element);
      const [decimalValue, fractionsValue] = currentValue.split('.');

      // checking to validate the max value for both decimal and fractions Values
      // ( maxLength - 3 ) to except the fractions
      if (
        decimalValue.length > maxLength ||
        (fractionsValue?.length > 2 && withDot)
      ) {
        return;
      }

      const isAdd = element !== 'del';
      value.current = isAdd
        ? value.current + element
        : value.current.slice(0, Math.max(currentLength - 1, 0));

      onTextChange(value.current);
    };

    const RenderNumber = ({item}) => {
      let withBoadrder;
      let value;
      switch (item) {
        case '.':
        case 'del':
          withBoadrder = false;
          break;
        default:
          withBoadrder = true;
      }
      if (
        item === '.' &&
        !withDot &&
        typeof props.FaceIdAction !== 'function'
      ) {
        return (
          <TouchableOpacity
            {...getTestId(`keyboard-element-${item}`)}
            key={item}
            delayPressIn={0}
            disabled={true}
            style={{flex: 1, padding: 5}}
            onPressIn={() => onChange(item)}>
            <View
              style={{
                flex: 1,
              }}
            />
          </TouchableOpacity>
        );
      } else if (
        item === '.' &&
        !withDot &&
        typeof props.FaceIdAction === 'function'
      ) {
        return (
          <TouchableOpacity
            {...getTestId(`biometric-${item}`)}
            delayPressIn={0}
            key={item}
            style={{flex: 1, padding: 5}}
            onPressIn={
              isBioEnabled === true ? () => props.FaceIdAction() : null
            }>
            <View
              style={{
                // width: '100%',
                // aspectRatio: 1.7,
                minHeight: 60,
                borderRadius: 10,
                borderColor: AppStylesV2.content_paragraph,
                justifyContent: 'center',
                borderWidth: withBoadrder ? 1 : 0,
                alignItems: 'center',
              }}>
              {isBioEnabled === true && (
                <Icon name={biometric} height={34} width={34} />
              )}
            </View>
          </TouchableOpacity>
        );
      }
      return (
        <TouchableOpacity
          {...getTestId(`keyboard-element-${item}`)}
          delayPressIn={0}
          key={item}
          style={{flex: 1, padding: 5}}
          onPressIn={() => onChange(item)}>
          <View
            style={{
              // width: '100%',
              // aspectRatio: 1.7,
              minHeight: 60,
              borderRadius: 10,
              borderColor: AppStylesV2.content_paragraph,
              justifyContent: 'center',
              borderWidth: withBoadrder ? 1 : 0,
              alignItems: 'center',
            }}>
            {item !== 'del' ? (
              <Text size={22}>{item}</Text>
            ) : (
              <Icon name={'DeleteKeyboard'} height={40} width={40} />
            )}
          </View>
        </TouchableOpacity>
      );
    };
    return (
      <View
        style={{
          flexGrow: 1,
          width: '100%',
        }}>
        <FlatList
          columnWrapperStyle={Style.containerStyle}
          numColumns={3}
          data={numbers.current}
          renderItem={({item, index, separators}) => (
            <RenderNumber item={item} />
          )}
        />
      </View>
    );
  }),
  (prevProps, newProps) => newProps.maxLength == prevProps.maxLength
);
