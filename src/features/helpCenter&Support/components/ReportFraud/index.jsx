import React, {forwardRef} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import IconsV2 from 'src/components/IconsV2';
import TextV2 from 'src/components/TextV2/TextV2';
import ButtonV2 from 'src/components/ButtonV2';
import {PageSpace} from 'urpay/components';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {Util} from 'urpay/utils';

export const ReportFraud = forwardRef(
  ({onSelectSaudi, onSelectOtherCountry}, ref) => {
    const _styles = useStyle(styles);
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    return (
      <SliderModalV2
        ref={ref}
        isFullPage={false}
        snapPoint={Util.Functions.GetDeviceDimensions().height * 0.5}
        maxHeight={Util.Functions.GetDeviceDimensions().height * 0.5}
        backgroundColor={AppStylesV2.background_light}>
        <View style={_styles.container}>
          <IconsV2
            name="callOutGoing"
            width={64}
            height={64}
            fill="#2563F7"
            style={_styles.icon}
          />
          <TextV2 size="24" weight="bold" style={_styles.title}>
            {t('Help&Sup.Location.Title')}
          </TextV2>
          <TextV2
            size="16"
            color={AppStylesV2.content_paragraph}
            style={_styles.subtitle}>
            {t('Help&Sup.Location.Description')}
          </TextV2>
          <ButtonV2
            label={t('OtherCountry.Button')}
            type="secondary"
            style={_styles.button}
            action={onSelectSaudi}
          />
          <PageSpace size={10} />
          <ButtonV2
            label={t('InsideKSA.Button')}
            type="secondary"
            style={_styles.button}
            action={onSelectOtherCountry}
          />
        </View>
      </SliderModalV2>
    );
  }
);
