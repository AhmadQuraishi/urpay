import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/components/TextV2/TextV2';
import {Switcher} from 'src/components/InputFieldsV2';
import getTestId from 'urpay/utils/getTestId';

const ConsentStatusSwitch = ({title, status, onToggle, disabled = false}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  const getStatusText = () => {
    return status ? t('Accepted.Status') : t('status.Rejected');
  };

  const getStatusColor = () => {
    return status ? AppStylesV2.background_positive : AppStylesV2.content_negative;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.consent-status-switch')}
        style={styles.rowContainer}
        onPress={onToggle}
        disabled={disabled}>
        <View style={styles.leftSection}>
          <Text size="16" style={styles.title}>
            {title}
          </Text>
          <Text size="12" color={getStatusColor()} style={styles.status}>
            {getStatusText()}
          </Text>
        </View>
        <View style={styles.rightSection}>
          <Switcher
            value={status}
            onChange={onToggle}
            disabled={disabled}
            bgColor={AppStylesV2.button_primary}
            closedBgColor={AppStylesV2.button_disabled}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const style = (AppStylesV2) => ({
  container: {
    paddingHorizontal: 30,
    paddingBottom: 30,
    backgroundColor: AppStylesV2.background_light,
    paddingTop: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flex: 1,
    flexDirection: 'column',
  },
  title: {
    fontWeight: '600',
    color: AppStylesV2.content_heading,
    marginBottom: 8,
  },
  status: {
    fontSize: 12,
    fontWeight: '500',
  },
  rightSection: {
    paddingLeft: 16,
  },
});

export default ConsentStatusSwitch;
