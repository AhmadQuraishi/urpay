// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import Button from '../../components/ButtonV2';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {AddExpenseContextType2} from './newAddExpense';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const AddExpenseResult = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext: AddExpenseContextType2 =
    React.useContext(MultiStepFlowContext);
  const userAmount =
    multiStepContext.config.participants[
      multiStepContext.config.expensePaidByPartyMobile
    ];

  return (
    <View
      {...getTestId('View.58864a3e-90bf-484b-8486-867fc62dcfd0')}
      style={{
        height: AppStylesV2.modalHeight * 0.7,
        justifyContent: 'space-between',
        marginTop: 50,
      }}>
      <SuccessNewContainer
        {...getTestId(
          'SuccessNewContainer.e7b5c2a3-3b90-449c-989b-7278ec40bcb9'
        )}
        messageStyle={{marginTop: 5}}
        message={t('expenses.messages.createExpenseSuccess')}
        title={
          t('general.sar') +
          ' ' +
          Util.Functions.MoneyFormat(
            multiStepContext.config.expenseAmount - userAmount.amount || 0
          )
        }
      />
      <View
        {...getTestId('View.c05d8fd0-9813-40c3-b799-8e880b43e8d2')}
        style={{alignItems: 'center'}}>
        <Button
          label={t('general.done')}
          action={() => {
            multiStepContext.close();
          }}
          type={'primary'}
          style={{width: '90%'}}
        />
      </View>
    </View>
  );
};
