import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {useTranslation} from 'react-i18next';
import Text from 'src/components/TextV2/TextV2';
import Icon from 'src/components/IconsV2';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export default function ConsentListItem({item, onItemPress}) {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const {
    policyTitle: title,
    policyVersion: version,
    consentStatus: status,
  } = item;

  const getItemStatus = () => {
    switch (status) {
      case true:
        return t('Accepted.Status');
      case false:
        return t('Rejected.Status');
      default:
        return t('Pending.Status');
    }
  };

  const getItemColor = () => {
    switch (status) {
      case true:
        return AppStylesV2.background_positive;
      case false:
        return AppStylesV2.content_negative;
      default:
        return AppStylesV2.background_warning;
    }
  };

  return (
    <View key={item.id} style={styles.container}>
      <TouchableOpacity
        {...getTestId(
          `TouchableOpacity.c8f0f901-9acd-468a-a39d-20e8cb925edc-${item.id}`
        )}
        onPress={() => {
          onItemPress(item);
        }}
        style={styles.rowContainer}>
        <View style={styles.leftSection}>
          <Text size="14" style={styles.label}>
            {t(title)}
          </Text>
          {status === true && !!version ? (
            <Text
              size="14"
              color={AppStylesV2.content_heading}
              style={[styles.label, styles.version]}>
              {`${t('Ver.Label')} ${version}`}
            </Text>
          ) : null}
          <Text
            size="12"
            color={getItemColor()}
            style={[styles.label, styles.status]}>
            {getItemStatus()}
          </Text>
        </View>
        <View style={styles.rightSection}>
          <Icon name="RightArrow" width={20} height={20} fill={'#6A7483'} />
        </View>
      </TouchableOpacity>
      <View style={styles.borderBottom} />
    </View>
  );
}

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    rowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 5,
    },
    leftSection: {
      flexDirection: 'column',
      paddingVertical: 10,
    },
    label: {
      fontSize: 14,
      paddingVertical: 2,
      fontWeight: 500,
    },
    version: {
      fontSize: 14,
      opacity: 0.6,
      fontWeight: 400,
    },
    status: {
      fontSize: 12,
    },
    rightSection: {
      paddingVertical: 25,
    },

    borderBottom: {
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,

      flex: 1,
      alignItems: 'center',
      flexDirection: 'row',
    },
  });
