// @flow

import React from 'react';
import {useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {View, TextInput} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import Text from 'src/components/TextV2';
import {isAlphanumericWithArabic} from 'src/v2/features/marketplace/digital/util';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';

type Props = {};

export const CardBack = ({
  backgroundColor,
  placeholderText = '',
  placeholderStyle = {},
  textStyle = {},
  maxLength = 60,
  counterStyle = {},
  textMessage = '',
  onSetTextMessage = () => {},
}: Props) => {
  const giftMode = useSelector(getDMPGiftModeProps);
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const [message, setMessage] = React.useState('');

  useEffect(() => {
    if (giftMode?.giftMessage?.length > 0) {
      handleText(giftMode?.giftMessage);
    }
  }, [giftMode]);

  const handleText = (text) => {
    if (isAlphanumericWithArabic(text)) {
      onSetTextMessage(text);
    }
  };

  return (
    <View
      
      style={[styles.container, {paddingTop: 4}]}>
      <View
        style={[
          styles.messageCard,
          {backgroundColor: backgroundColor ?? AppStylesV2.button_secondary},
        ]}>
        <TextInput
          
          style={[
            styles.input,
            textStyle,
            message?.length === 0 && styles.placeholder,
            message?.length === 0 && placeholderStyle,
          ]}
          placeholder={placeholderText || 'Enter your message here'}
          placeholderTextColor={
            placeholderStyle.color || AppStylesV2.content_paragraph
          }
          placeholderStyle={[styles.placeholder, placeholderStyle]}
          value={textMessage}
          onChangeText={handleText}
          multiline
          maxLength={maxLength}
          textAlignVertical={'center'}
        />
        <View style={styles.counterContainer}>
          <Text
            
            style={[styles.counter, counterStyle]}>
            {textMessage?.length ?? 0}/{maxLength}
          </Text>
        </View>
      </View>
    </View>
  );
};
