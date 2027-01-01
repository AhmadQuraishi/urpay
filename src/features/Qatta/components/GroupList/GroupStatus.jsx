// @flow
import React from 'react';
import type {Node} from 'react';
import {View, StyleSheet} from 'react-native';
import {useTranslation} from 'react-i18next';
import Text from 'src/components/TextV2/TextV2';
import {GROUP_STATUS} from '../../constants';
import type {GroupStatusType} from '../../api/splitwise.types';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  unpaidQattaExists: boolean,
  status?: GroupStatusType,
};
export const GroupStatus = ({unpaidQattaExists, status}): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const statusView = {
    [GROUP_STATUS.ACTIVE]: {
      label: t('QattaNStatus.Active'),
      color: AppStylesV2.content_positive,
    },
    [GROUP_STATUS.CLOSED]: {
      label: t('QattaNStatus.Closed'),
      color: AppStylesV2.content_negative,
    },
    [GROUP_STATUS.TO_BE_CLOSED]: {
      label: t('QattaNStatus.ClosingSoon'),
      color: AppStylesV2.secondary_yellow,
      bgColor: AppStylesV2.new_background_color_10,
    },
  };

  if (!unpaidQattaExists && !status) return null;
  return (
    <View
      style={[
        styles.container,
        !status && {
          backgroundColor: statusView[GROUP_STATUS.TO_BE_CLOSED].bgColor, // unpaidQattaExists bg color
        },
      ]}>
      <Text
        color={statusView[status || GROUP_STATUS.TO_BE_CLOSED].color}
        size={'12'}>
        {status ? statusView[status].label : t('UnpaidQatta.Status')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 6,
    borderRadius: 16,
  },
});
