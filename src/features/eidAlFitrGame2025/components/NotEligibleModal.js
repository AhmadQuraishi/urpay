// @flow

import React from 'react';
import {View, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../../components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2/TextV2';
import Button from 'src/components/ButtonV2/index';
import IconsV2 from 'src/components/IconsV2';
import {PrivateRoutes} from '../../../routes/RoutesList';

export const NotEligibleModal: React$AbstractComponent<{}, Object> =
  React.forwardRef((props, ref) => {
    const {t} = useTranslation();
    const navigation = useNavigation();
    const {AppStylesV2} = useTheme();
    const styles = useStyle(createStyles);

    return (
      <SliderModalV2
        ref={ref}
        maxHeight={500}
        snapPoint={600}
        biggerHeader={true}
        avoidKeyboard={true}
        closeClickOutSide={false}
        footerComponent={() => {
          return (
            <View style={styles.footerContainer}>
              <Button
                type="primary"
                label={t('GotIt.Button')}
                style={styles.footerButton}
                action={() => {
                  navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
                }}
              />
            </View>
          );
        }}
        style={styles.slider}
        withBack={false}
        scrollEnabled={false}>
        <View style={styles.iconContainer}>
          <IconsV2
            name={'Info'}
            width={90}
            height={90}
            fill={AppStylesV2.primary}
          />
        </View>
        <SliderModalTitle title={t('Eidiya.NoG.Title')} />
        <Text
          size="14"
          style={styles.headerTitle}
          color={AppStylesV2.content_paragraph}>
          {t('Eidiya.NoG.Description')}
        </Text>
      </SliderModalV2>
    );
  });

const createStyles = (AppStylesV2) =>
  StyleSheet.create({
    headerTitle: {
      textAlign: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      marginTop: 22,
    },
    footerButton: {
      marginBottom: 20,
    },
    slider: {
      backgroundColor: AppStylesV2.background_light,
    },
    iconContainer: {
      justifyContent: 'center',
      alignSelf: 'center',
      marginBottom: 20,
      marginTop: 20,
    },
    footerContainer: {
      height: 170,
      paddingBottom: 20,
      paddingHorizontal: AppStylesV2.page_padding,
      justifyContent: 'space-around',
    },
  });
