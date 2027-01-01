import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';

const Actions = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <View style={{backgroundColor: AppStylesV2.banner_bg_1}}>
      {props.customActionView}
      {props.secondaryButton && (
        <Button
          label={props.secondaryButton?.label}
          action={props.secondaryButton?.action}
          type={'secondary'}
          containerStyle={{marginBottom: AppStylesV2.page_padding}}
        />
      )}
      <Button
        label={props.btn.label ?? t('General.Done')}
        action={props.btn?.action}
        type={'primary'}
        loading={props.btn?.loading}
      />
    </View>
  );
};

export default Actions;
