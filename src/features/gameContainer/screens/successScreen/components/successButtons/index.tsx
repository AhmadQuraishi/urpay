import {t} from 'i18next';
import React from 'react';
import {View} from 'react-native';
import Button from 'src/components/ButtonV2';
import styles from './style';
import {useStyle} from 'src/Theme/useStyle';

const SuccessButtons = ({shareAction, doneAction}) => {
  const style = useStyle(styles);
  return (
    <View style={style.buttonContainer}>
      <Button label={t('Share.Button')} type="secondary" action={shareAction} />
      <Button label={t('Done.Button')} type="primary" action={doneAction} />
    </View>
  );
};

export default SuccessButtons;
