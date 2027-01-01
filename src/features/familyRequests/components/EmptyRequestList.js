//@flow

import type {Node} from 'react';

import {ActivityIndicator} from '../../../components/ActivityIndicator';
import IconsV2 from '../../../components/IconsV2';
import Text from '../../../components/TextV2';

import React from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  isSubmitting: boolean,
  selectedTabIndex: number,
};

export const EmptyRequestList = ({
  isSubmitting,
  selectedTabIndex,
}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  if (isSubmitting) {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.6119edd4-9942-4960-9567-977f01e9e106')}
      />
    );
  }

  return (
    <View
      {...getTestId('View.7cad31e9-d26c-4abd-94f4-ea8a566e18bd')}
      style={styles.container}>
      <IconsV2
        {...getTestId('Icon.6ebe71ec-851a-4b23-bf22-a7ad78605598')}
        name="EmptyEidya"
        width={120}
        height={120}
      />
      <Text
        {...getTestId('Text.1149e266-c4d5-4bc6-869d-6baa99b026eb')}
        color={AppStylesV2.content_paragraph}
        size={24}
        weight="regular"
        style={styles.title}
        align="center">
        {t(
          selectedTabIndex === 0
            ? 'FWRevamp.RejectSuccess.Title'
            : 'FWRevamp.Colsed.Title'
        )}
      </Text>
      <Text
        {...getTestId('Text.f55bd9da-616c-46d4-8c43-679e7389338e')}
        color={AppStylesV2.content_paragraph}
        size={14}
        weight="light"
        style={styles.description}
        align="center">
        {t(
          selectedTabIndex === 0
            ? 'FWRevamp.RejectSuccess.Description'
            : 'FWRevamp.Colsed.Description'
        )}
      </Text>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 80,
      backgroundColor: AppStylesV2.background_default,
    },
    title: {
      marginTop: 20,
    },
    description: {
      marginTop: 5,
    },
  });
