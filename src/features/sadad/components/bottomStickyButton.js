//@flow
import * as React from 'react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, LayoutAnimation, Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIsFocused } from '@react-navigation/core';

import getTestId from 'src/util/getTestId';
import ButtonV2 from 'src/components/ButtonV2';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  disabled?: boolean,
  loading?: boolean,
  onPress: () => any,
  label: string,
  children?: React.Node,
  withHorizontalPadding?: boolean,
  withKeyboardHandling?: boolean,
  buttonContainerStyle?: Object,
  lableVariables?: Object,
};

const BottomStickyButton = ({
  label = 'sawaRecharge.Next',
  withHorizontalPadding = true,
  withKeyboardHandling = false,
  ...props
}: Props): React.Node => {
  const { AppStylesV2 } = useTheme();
  const {
    disabled,
    loading,
    onPress,
    children,
    buttonContainerStyle,
    lableVariables,
  } = props || {};

  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const { t } = useTranslation();
  const { bottom = 0 } = useSafeAreaInsets();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (withKeyboardHandling) {
      let keyboardDidShowListener, keyboardDidHideListener;
      if (isFocused) {
        const eventShow = Platform.select({
          ios: 'keyboardWillShow',
          android: 'keyboardDidShow',
        });
        const eventHide = Platform.select({
          ios: 'keyboardWillHide',
          android: 'keyboardDidHide',
        });
        keyboardDidShowListener = Keyboard.addListener(eventShow, (event) => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setKeyboardHeight((event.endCoordinates?.height || 390) + 15);
        });
        keyboardDidHideListener = Keyboard.addListener(eventHide, () => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setKeyboardHeight(0);
        });
      } else {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setKeyboardHeight(0);
      }

      return () => {
        keyboardDidShowListener?.remove?.();
        keyboardDidHideListener?.remove?.();
      };
    }
  }, [withKeyboardHandling, isFocused]);

  const marginBottom = keyboardHeight || bottom || 10;

  const sidePosition = withHorizontalPadding ? AppStylesV2.page_padding : 0;

  return (
    <View
      {...getTestId('View.b8ce712a-4ccc-44c1-9a87-78a58b2036b6')}
      style={[
        {
          justifyContent: 'flex-start',
          position: 'absolute',
          bottom: marginBottom,
          left: sidePosition,
          right: sidePosition,
        },
        buttonContainerStyle,
      ]}
    >
      <ButtonV2
        {...getTestId('ButtonV2.459b1995-29f2-4b9e-aa82-84baf5c0e66a')}
        style={{}}
        label={t(label, lableVariables)}
        action={onPress}
        loading={loading}
        type={'primary'}
        size={'large'}
        disabled={disabled}
      />
      {children}
    </View>
  );
};
export default BottomStickyButton;
