import React, {forwardRef} from 'react';
import {View} from 'react-native';
import {styles} from './styles';
import ButtonV2 from 'src/components/ButtonV2';
import IconsV2 from 'src/components/IconsV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {Util} from 'urpay/utils';

export const ReopenTicket = forwardRef(({onReopen, onClose}, ref) => {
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
        <IconsV2 name="replace" width={64} height={64} />
        <PageSpace size={16} />
        <Text size="24" color={AppStylesV2.content_body}>
          {t('Help.Reopen.Title')}
        </Text>
        <PageSpace size={16} />
        <Text size="16" color={AppStylesV2.content_paragraph}>
          {t('Help.Reopen.Description')}
        </Text>
        <PageSpace size={32} />
        <ButtonV2
          label={t('NoThanks.Button')}
          type="secondary"
          action={onClose}
          containerStyle={_styles.noThanksBtn}
        />
        <ButtonV2
          label={t('ReopenTicket.Button')}
          action={onReopen}
          containerStyle={_styles.reopenBtn}
        />
      </View>
    </SliderModalV2>
  );
});
