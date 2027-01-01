// @flow
import React from 'react';
import type {Node} from 'react';
import {View, StyleSheet} from 'react-native';
import Icon from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import type {ExpenseStatusType} from '../../api/splitwise.types';
import {EXPENSE_STATUSE} from '../../constants';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  qattaStatus: ExpenseStatusType,
  title: string,
};

export const EmptyQattaList = ({qattaStatus, title}: Props): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const QattaStatusEmptyText: Record<ExpenseStatusType, string> = {
    [EXPENSE_STATUSE.UNSETTLED]: t('QattaN.Unpaid.Description'),
    [EXPENSE_STATUSE.SETTLED]: t('QattaN.Paid.Description'),
    [EXPENSE_STATUSE.REJECTED]: t('QattaN.Rejected.Description'),
  };
  return (
    <View style={styles.container}>
      <Icon name={'EmptyEidya'} width={120} height={120} />
      <Text
        color={AppStylesV2.content_paragraph}
        size={24}
        weight="regular"
        style={{marginTop: 20}}
        align={'center'}>
        {title}
      </Text>
      <Text
        color={AppStylesV2.content_paragraph}
        size={14}
        weight="light"
        style={{marginTop: 5}}
        align={'center'}>
        {QattaStatusEmptyText[qattaStatus]}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '20%',
  },
});
