import React, {forwardRef} from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import ButtonV2 from 'src/components/ButtonV2';
import Text from 'src/components/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';

export const DuplicateModal = forwardRef(({onExit}, ref) => {
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);
  const {t} = useTranslation();

  return (
    <SliderModalV2
      ref={ref}
      snapPoint={Util.Functions.GetDeviceDimensions().height * 0.5}
      maxHeight={Util.Functions.GetDeviceDimensions().height * 0.5}
      backgroundColor={AppStylesV2.background_light}>
      <View style={_styles.container}>
        <Icon name={'infoCircleRed'} width={100} height={100} />
        <View style={{marginTop: 15}}>
          <Text align={'center'} size={25}>
            {t('Help.Duplicates.Title')}
          </Text>
          <PageSpace />
          <Text
            align={'center'}
            size="18"
            color={AppStylesV2.content_paragraph}
            weight={'light'}>
            {t('Help.Duplicates.Description')}
          </Text>
        </View>
        <PageSpace size={40} />
        <View style={_styles.width100}>
          <ButtonV2
            label={t('Back2HelpCenter.Button')}
            textColor={AppStylesV2.primary}
            action={onExit}
          />
          <PageSpace size={20} />
        </View>
      </View>
    </SliderModalV2>
  );
});

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: '100%',
      width: '100%',
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
    },
    width100: {
      width: '100%',
    },
  });
