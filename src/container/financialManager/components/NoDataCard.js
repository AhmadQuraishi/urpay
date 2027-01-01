//@flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import Text from '../../../components/TextV2';
import Icon from '../../../components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onPress: () => void,
  style?: *,
};

const NoDataCard = React.memo(({onPress = () => {}, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const onRefreshPress = () => {
    props?.onPress();
  };
  return (
    <View
      {...getTestId('View.604ec6f4-c1de-4093-8051-9f9a8293635c')}
      style={[styles.card, props?.style]}>
      <Text
        {...getTestId('Text.45f824e0-40a0-4011-bce8-a007d9a5fa46')}
        size={'20'}
        color={AppStylesV2.content_paragraph}
        style={styles.titleStyle}>
        {t('FManager.Empty.Title')}
      </Text>
      <Text
        {...getTestId('Text.007a01fb-4c53-442f-a6ad-3c9befb16094')}
        size={'16'}
        color={AppStylesV2.content_paragraph}
        weight={'light'}
        align={'center'}
        style={styles.descriptionStyle}>
        {t('FManager.Empty.Description3')}
      </Text>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.f729d5c2-f3be-4e23-9e18-b2a0c04bbba0')}
        activeOpacity={0.9}
        onPress={onRefreshPress}
        style={styles.reloadSection}>
        <View
          {...getTestId('View.2b47c07b-2512-480a-b20a-754b6e12e0d9')}
          style={styles.reloadBox}>
          <Icon
            {...getTestId('Icon.b5729b5e-75d0-4872-adb8-0be4294b3915')}
            name={'RefreshV2'}
            height={16}
            width={16}
          />
          <Text
            {...getTestId('Text.2111c12d-20c0-4bc8-8516-eedefdcd9067')}
            size={'12'}
            color={AppStylesV2.primary}
            style={styles.reloadText}>
            {t('Reload.Button')}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
});

export default NoDataCard;
const style = (AppStylesV2) =>
  StyleSheet.create({
    card: {
      alignSelf: 'stretch',
      alignItems: 'center',
      paddingVertical: 24,
      backgroundColor: AppStylesV2.background_light,
      ...AppStylesV2.shadow(),
      borderRadius: 16,
    },
    titleStyle: {marginBottom: 8},
    descriptionStyle: {
      lineHeight: 20,
      marginBottom: 16,
      maxWidth: 300,
    },
    reloadText: {marginHorizontal: 4},
    reloadSection: {
      padding: 10,
      alignSelf: 'center',
    },
    reloadBox: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });
