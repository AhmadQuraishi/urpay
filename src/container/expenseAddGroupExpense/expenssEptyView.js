//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import PageContainer from '../../components/PageContainer';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  type: 'expense' | 'group' | 'settleExpense',
};

export const ExpenseListEmptyListView = ({type = 'group', ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const renderMessage = () => {
    switch (type) {
      case 'expense':
        return t('expenses.messages.emptyGroupList');
      case 'group':
        return t('expenses.messages.emptyExpenseList');
      case 'settleExpense':
        return t('expenses.messages.emptySettleExpenses');
      default:
        return t('expenses.messages.emptyGroupList');
    }
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.c3b54f6b-d8c4-4a55-bda4-58ae33d1bdae')}
      style={{
        backgroundColor: AppStylesV2.background_light,
        alignItems: 'center',
      }}>
      <Icon
        {...getTestId('Icon.10508808-55e5-4952-af7e-8fe2aeec27ca')}
        name={'SplitWiseEmptyView'}
        width={200}
        height={200}
      />

      <Text
        {...getTestId('Text.18a8947f-1eee-46f9-b186-06eb47e6e57a')}
        color={AppStylesV2.content_paragraph}
        size={8}>
        {renderMessage()}
      </Text>
    </PageContainer>
  );
};
