import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Button from 'src/components/ButtonV2';
import {t} from 'i18next';

type Props = {
  handleCancel: any;
  handleSelect: any;
  isDisabled?: boolean;
};

const FooterButtons = ({handleCancel, handleSelect, isDisabled}: Props) => {
  const style = useStyle(styles);
  return (
    <View style={style.footer}>
      <Button
        label={t('Cancel.Button')}
        action={handleCancel}
        type="secondary"
        containerStyle={{flex: 1}}
      />
      <Button
        label={t('Select.Button')}
        action={handleSelect}
        type="primary"
        containerStyle={{flex: 1}}
        disabled={isDisabled}
      />
    </View>
  );
};

export default FooterButtons;
