//@flow

import type {Node} from 'react';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {GAME_INSTRUCTIONS, GAME_STEPS} from '../constants';

type Props = {
  isModal?: boolean,
};

export const GameInstructions = ({isModal}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const _styles = useStyle(styles);

  return (
    <View
      style={[
        _styles.container,
        {
          margin: isModal ? 0 : AppStylesV2.page_padding,
          borderWidth: isModal ? 0 : 1.5,
          paddingHorizontal: isModal ? 8 : 20,
        },
      ]}>
      {/* Steps */}
      {GAME_STEPS.map((step) => (
        <View key={step.key} style={_styles.itemContainer}>
          <IconsV2 name={step.icon} height={42} width={42} />

          <Text
            color={AppStylesV2.content_heading}
            size="14"
            weight="regular"
            style={{flex: 1}}>
            {t(step.title)}
          </Text>
        </View>
      ))}

      <View style={_styles.border} />

      {/* Instructions */}
      {GAME_INSTRUCTIONS.map((inst) => (
        <View key={inst.key} style={_styles.itemContainer}>
          <IconsV2 name={inst.icon} height={42} width={42} />
          <View style={{flex: 1}}>
            <Text
              style={_styles.text}
              color={AppStylesV2.content_heading}
              size="16"
              weight="regular">
              {t(inst.title)}
            </Text>
            <Text
              style={_styles.text}
              color={AppStylesV2.content_paragraph}
              size="12"
              weight="regular">
              {t(inst.subTitle)}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    itemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
      marginTop: 12,
      minHeight: 45,
    },
    container: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 24,
      margin: AppStylesV2.page_padding,
      paddingTop: 8,
      paddingBottom: 25,
      borderColor: AppStylesV2.border_action,
      minHeight: '40%',
    },
    border: {
      borderTopColor: AppStylesV2.border_dark,
      borderTopWidth: 1,
      marginTop: 16,
      marginBottom: 4,
    },
    text: {
      width: '90%',
    },
  });
