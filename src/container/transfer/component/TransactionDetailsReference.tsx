import {Clipboard, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useCallback} from 'react';
import {useDispatch} from 'react-redux';
import getTestId from 'src/util/getTestId';
import Icon from 'src/components/IconsV2';
import TextV2 from 'src/components/TextV2';
import {SetToast} from 'src/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

export default function ({referenceNumber, label}) {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const onPress = useCallback(() => {
    Clipboard.setString(referenceNumber);
    dispatch(SetToast(t('general.messages.47', {name: label}), 'success'));
  }, [dispatch, label, referenceNumber, t]);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Icon name={'CopyV3'} width={16} height={16} fill={AppStylesV2.primary} />
      <TextV2
        numberOfLines={2}
        style={styles.textStyle}
        {...getTestId('Text.488315d7-0f91-48b6-8cb2-e7436985ae2e')}
        weight={'bold'}
        size={referenceNumber?.length > 20 ? '12' : '14'}
        color={AppStylesV2.content_heading}>
        {referenceNumber}
      </TextV2>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    maxWidth: '50%',
  },
  textStyle: {marginStart: 5, maxWidth: '85%'},
});
