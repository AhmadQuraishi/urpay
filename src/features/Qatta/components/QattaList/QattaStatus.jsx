// @flow
import React from 'react';
import type {Node} from 'react';
import {View} from 'react-native';
import type {ExpenseStatusType} from '../../api/splitwise.types';
import {useTranslation} from 'react-i18next';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  status: ExpenseStatusType,
};
export const QattaStatus = ({status}): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const statusView = {
    UNSETTLED: {
      label: t('QattaStatus.Unpaid'),
      color: AppStylesV2.new_background_color_4,
    },
    SETTLED: {
      label: t('QattaStatus.Paid'),
      color: AppStylesV2.new_background_color_5,
    },
    REJECTED: {
      label: t('QattaStatus.Rejected'),
      color: AppStylesV2.new_background_color_6,
    },
    UNSETTLED_INITIATED: {
      label: t('QattaStatus.InProgress'),
      color: AppStylesV2.new_background_color_4,
    },
    SETTLED_PAID: {
      label: t('QattaStatus.Paid'),
      color: AppStylesV2.new_background_color_5,
    },
    UNSETTLED_FAILED: {
      label: t('Failed.Status'),
      color: AppStylesV2.new_background_color_6,
    },
  };

  return (
    <View>
      <Text color={statusView[status].color} size={'10'}>
        {statusView[status].label}
      </Text>
    </View>
  );
};
