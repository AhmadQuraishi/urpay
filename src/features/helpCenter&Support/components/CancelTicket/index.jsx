import React, {forwardRef} from 'react';
import {View} from 'react-native';
import {styles} from './styles';
import ButtonV2 from 'src/components/ButtonV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import IconsV2 from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {Util} from 'urpay/utils';

export const CancelTicket = forwardRef(
  ({onCancel, onClose, isCanceling}, ref) => {
    const _styles = useStyle(styles);
    const {t} = useTranslation();
    const {AppStylesV2} = useTheme();
    return (
      <SliderModalV2
        ref={ref}
        isFullPage={false}
        snapPoint={Util.Functions.GetDeviceDimensions().height * 0.5}
        maxHeight={Util.Functions.GetDeviceDimensions().height * 0.5}
        backgroundColor={AppStylesV2.background_light}>
        <View style={_styles.container}>
          <IconsV2 name="deleteCircle" width={64} height={64} />
          <PageSpace size={16} />
          <Text size="24" color={AppStylesV2.content_body}>
            {t('Help.CancelTicket.Title')}
          </Text>
          <PageSpace size={16} />
          <Text size="16" color={AppStylesV2.content_paragraph}>
            {t('Help.CancelTicket.Descriptio')}
          </Text>
          <PageSpace size={32} />
          <ButtonV2
            label={t('NoThanks.Button')}
            type="secondary"
            action={onClose}
            containerStyle={_styles.noThanksBtn}
          />
          <ButtonV2
            loading={isCanceling}
            label={t('CancelTicket.Button')}
            action={onCancel}
            containerStyle={_styles.cancelBtn}
          />
        </View>
      </SliderModalV2>
    );
  }
);
