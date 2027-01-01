import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2/TextV2';
import { useTheme } from 'src/Theme/useTheme';
import getTestId from 'urpay/utils/getTestId';

type Props = {};

export const SurveySuccessModal: React.AbstractComponent<Props, Object> =
  React.forwardRef((props: Props, ref) => {

    const {AppStylesV2} = useTheme()
    const {t} = useTranslation();
    const sliderRef = React.useRef(null);
    const open = () => sliderRef.current?.open();
      const close = () => {
        props?.closeSurvey?.()
      };

      React.useImperativeHandle(ref, () => ({
        open,
        close,
      }));

      const title = props?.text?.title || "SurvayPop.Shared.Title"
      const description = props?.text?.description || 'SurvayPop.Shared.Description'
    return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.f9c93489-dead-40b4-aaf6-162b5b63e2bd')}
        ref={sliderRef}
        snapPoint={380}
        headerLineWidth={80}
        scrollEnabled={false}
        showClose={false}
        headerLineColor={AppStylesV2.modal_knob_color}
        headerLineStyle={styles.headerLineStyle}
        style={styles.modal}
        onClose={close}
        bgColor={AppStylesV2.background_light}>
        <View
            {...getTestId('View.f9c93489-dead-40b4-aaf6-163b5b63x2bd')}
          style={styles.container}>
          <IconsV2
            name={'VerifyV2'}
            height={106}
            width={106}
          />
          <Text
            {...getTestId('Text.f9c99489-dead-49b4-aaf6-163b5w63x2bd')}
            size={20}
            color={AppStylesV2.content_heading}
            align={'center'}
            style={styles.title}>
            {t(title)}
          </Text>
          <Text
            {...getTestId('Text.f9c99489-debd-40b4-aaf6-183b5w68x2bd')}
            size={14}
            color={AppStylesV2.content_paragraph}
            align={'center'}
            style={styles.subTitle}>
            {t(description)}
          </Text>
        </View>
      </SliderModalV2>
    </>
  );
});

const styles = StyleSheet.create({
    modal: {borderTopRightRadius: 16, borderTopLeftRadius: 16},
    headerLineStyle:{height: 4, borderRadius: 100},
    container: {
        flex: 1,
        alignSelf: 'stretch',
        height: 320,
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    title: {
        marginTop: 40,
        marginBottom: 12,
    },
    subTitle: {lineHeight: 17},
});
