import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import TextV2 from 'src/components/TextV2';
import ButtonV2 from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import styles from './style';

export const ShareSheetContent = ({onShareText, onShareImage}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <View
      {...getTestId('View.local-share-history-content')}
      style={styles.mainContainer}>
      <TextV2
        style={styles.title}
        size={24}
        weight={'regular'}
        align={'center'}
        color={AppStylesV2.content_heading}>
        {t('IntTransfer.Share.Title')}
      </TextV2>
      <TextV2
        style={styles.textSubTitle}
        size={16}
        weight={'light'}
        align={'center'}
        color={AppStylesV2.content_paragraph}>
        {t('IntTransfer.Share.Description')}
      </TextV2>
      <ButtonV2
        type={'secondary'}
        action={onShareText}
        containerStyle={styles.button}
        size={'large'}
        label={t('ShareAsText.Button')}
      />
      <ButtonV2
        action={onShareImage}
        containerStyle={[styles.button, styles.imageButton]}
        size={'large'}
        label={t('ShareAsImage.Button')}
      />
    </View>
  );
};
