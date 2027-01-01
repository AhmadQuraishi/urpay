// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import _ from 'lodash';
import {TransactionDetails} from '../../components/TransactionDetails/transactionDetails';

import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useRef} from 'react';
import {ManageExpense} from './manageExpense';
import {AddExpense} from '../expensesAddExpense/newAddExpense';

type Props = {
  expenseDetails: Object,
  onRefresh: () => void,
};
export const ManageExpenseActions = React.memo(
  (props: Props): React.Node => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const manageRef = useRef();
    const editRef = useRef();
    const [loading, setLoading] = React.useState(false);

    // const actionsList = (showData) => {
    //   if (expenseDetails === null) {
    //     return [];
    //   }
    //   return [].actionsList.map((action) => {
    //     switch (action) {
    //       case Util.Constants.ACTIONS_LIST.SHARE:
    //         return {
    //           label: t('general.share'),
    //           icon: 'Share',
    //           action: () => {},
    //         };
    //     }
    //   });
    // };

    const openDetails = () => {
      manageRef.current.open('top');
    };
    const renderActions = () => {
      let actions = [
        {
          label: t('expenses.expenseDetails'),
          icon: 'QattaDetails',
          action: openDetails,
        },
      ];
      if (props.expenseDetails?.isEditable === true) {
        actions.push({
          label: t('expenses.editExpense'),
          icon: 'Edit',
          action: openEdit,
        });
      }
      return actions;
    };
    const openEdit = () => {
      return editRef.current.open('top');
    };
    return (
      <>
        <TransactionDetails
          {...getTestId(
            'TransactionDetails.3796bffb-48bb-4c61-9d12-a065171657da'
          )}
          style={{marginTop: 20}}
          actions={renderActions()}
          data={[]}
        />
        <ManageExpense
          {...getTestId('ManageExpense.2dd1c02f-d22c-4ccb-acda-1bff6b3a1556')}
          onSuccessManualSettle={props.onRefresh}
          openSendReminder={props.openSendReminder}
          ref={manageRef}
          expenseDetails={props.expenseDetails}
          onRateClose={props.onRateClose}
          refresh={props.onRefresh}
        />
        <AddExpense
          {...getTestId('AddExpense.d9e60882-5f74-48fe-93a6-76ed6f6d8998')}
          ref={editRef}
          initialStep={1}
          selectedGroupId={props.expenseDetails.groupId}
          refresh={props.onRefresh}
          expense={{
            id: props.expenseDetails.expenseId,
            amount: props.expenseDetails.expenseAmount,
            expenseName: props.expenseDetails.expenseName,
            expenseSplitMethod: props.expenseDetails.expenseSplitMethod,
            expensePaidByPartyMobile:
              props.expenseDetails.expensePaidByPartyMobile,
            shares: props.expenseDetails.shares,
            isEditable: props.expenseDetails.isEditable,
          }}
        />
      </>
    );
  },
  () => true
);
