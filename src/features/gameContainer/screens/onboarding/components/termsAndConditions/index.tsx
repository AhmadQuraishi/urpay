import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {CheckBoxV2} from 'src/components/CheckboxV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {TextV2} from 'urpay/components';
import styles from './styles';
import useController from './controller';
import {ITermsProps} from 'src/features/gameContainer/interface/terms.interface';

const TermsAndConditions = ({setIsTermsAccepted}: ITermsProps) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {onTermsChecked, openLink, termsOption,onFullNameChecked, allowFullName} = useController({
    setIsTermsAccepted,
  });

  return (
    <View style={style.container}>
      <View style={style.textContainer}>
        <CheckBoxV2
          onClick={onTermsChecked}
          key={'termsAndConditions'}
          isActive={termsOption}
        />
        <TextV2 size="14" color={AppStylesV2.content_body} style={style.text}>
          {t('AdhaEid.Dash.Checkbox1')}
        </TextV2>
        <TouchableOpacity
          onPress={openLink}
          style={{alignItems: 'center', alignContent: 'center'}}>
          <TextV2
            size="14"
            color={AppStylesV2.content_action_light}
            align="left">
            {t('TermsConditions.Button')}
          </TextV2>
        </TouchableOpacity>
      </View>

      <View style={style.textContainer}>
        <CheckBoxV2
          onClick={onFullNameChecked}
          key={'privacyAndPolicy'}
          isActive={allowFullName}
        />
        <TextV2
          size="14"
          numberOfLines={3}
          color={AppStylesV2.content_body}
          align="left"
          style={style.text}>
          {t('AdhaEid.Dash.Checkbox2')}
        </TextV2>
      </View>
    </View>
  );
};

export default TermsAndConditions;
