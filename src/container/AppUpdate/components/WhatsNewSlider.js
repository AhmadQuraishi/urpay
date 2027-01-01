import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, Text, View, Image} from 'react-native';
import {CardsSliderV2} from '../../../components/CardsSliderV2';
import {PageSpace} from 'urpay/components';
import {I18nManager} from 'react-native';
import {useTranslation} from 'react-i18next';
import {getScreenHight} from '../../../util/dimensionsUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const WhatsNewSlider = ({data}) => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const isRtl = I18nManager.isRTL;

  const renderItem = ({item}) => {
    return (
      <View
        {...getTestId('View.d5315e5f-c490-4dbd-a074-7d5100ab3017')}
        style={styles.itemContainer}>
        <View
          {...getTestId('View.d6ddb26e-045d-40a9-a5e3-0799a7aac14e')}
          style={styles.imageContainer}>
          <Image
            {...getTestId('Image.fccb8317-b3c9-4707-9b28-feb2a2bd1c2f')}
            source={{uri: isRtl ? item.imageURLAr : item.imageURLEn}}
            width={300}
            height={300}
          />
        </View>
        <View {...getTestId('View.e0f8c530-c145-477f-9383-93c9d75a2152')}>
          <Text
            {...getTestId('Text.12f40d03-f2d5-46a7-b48f-e1d07bc42a72')}
            style={styles.itemTitle}>
            {isRtl ? item.titleAr : item.titleEn}
          </Text>
          <Text
            {...getTestId('Text.0e9d1a45-3868-4e72-aab8-44a049af7a11')}
            style={styles.itemDescription}>
            {isRtl ? item.descriptionAr : item.descriptionEn}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <>
      <Text
        {...getTestId('Text.a5bb920a-d2be-43ab-921d-5b7a0d8cba17')}
        style={styles.title}>
        {t('Update.New.Title')}
      </Text>
      <PageSpace
        {...getTestId('PageSpace.781a4757-f3e2-4a84-bdc4-75a1b08d3f0b')}
        size={getScreenHight(2)}
      />
      <CardsSliderV2
        {...getTestId('CardsSliderV2.3ba6dff3-2be2-48ec-bddb-a6dde41aacca')}
        data={data}
        renderItem={renderItem}
        withPagination
        indicatorItemColor={AppStylesV2.primary}
        indicatorAlignment="start"
      />
    </>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    title: {
      fontSize: 32,
      fontWeight: '500',
    },
    itemContainer: {
      marginHorizontal: 16,
    },
    imageContainer: {
      alignItems: 'center',
    },
    itemTitle: {
      fontSize: 24,
      fontWeight: '500',
      alignSelf: 'flex-start',
      marginTop: 20,
    },
    itemDescription: {
      fontSize: 14,
      marginTop: 8,
      maxWidth: 250,
      color: AppStylesV2.content_paragraph,
      alignSelf: 'flex-start',
      writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
    },
  });

export default WhatsNewSlider;
