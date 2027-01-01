import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2/TextV2';
import { useTheme } from 'src/Theme/useTheme';
import getTestId from 'urpay/utils/getTestId';

type Props = {
  text?: {title: string; description: string};
};

export const SurveySuccessModal: React.FC<Props> =
  React.forwardRef((props: Props, ref) => {

    const {AppStylesV2} = useTheme()
    const {t} = useTranslation();
    const sliderRef = React.useRef<any>(null);
    const open = () => sliderRef.current?.open();
      const close = () => {
        sliderRef.current?.close();
      };

      React.useImperativeHandle(ref, () => ({
        open,
        close,
      }));
    return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.f9c93489-dead-40b4-aaf6-162b5b63e2bd')}
        ref={sliderRef}
        snapPoint={380}
        headerLineWidth={80}
        scrollEnabled={false}
        showClose={false}
        // headerLineColor={AppStylesV2.modal_knob_color}
        headerLineStyle={styles.headerLineStyle}
        style={styles.modal}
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
            {t(props.text?.title ?? 'SurvayPop.Shared.Title')}
          </Text>
          <Text
            {...getTestId('Text.f9c99489-debd-40b4-aaf6-183b5w68x2bd')}
            size={14}
            color={AppStylesV2.content_paragraph}
            align={'center'}
            style={styles.subTitle}>
            {t(props.text?.description ?? 'SurvayPop.Shared.Description')}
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
