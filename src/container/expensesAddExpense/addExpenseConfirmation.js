// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import LabelValue from '../../components/LabelValue/labelValue';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import Text from '../../components/Text';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {AddExpenseContextType2} from './newAddExpense';
import {
  getUserConsumerId,
  getUserMobile,
  getUserShowingFIrstNameBasedOnLang,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const AddExpenseConfirmation = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const userMobile = useSelector(getUserMobile);
  const consumerId = useSelector(getUserConsumerId);
  const wallets = useSelector(getUserWallets);
  const showingFirstNameBasedOnLang = useSelector(
    getUserShowingFIrstNameBasedOnLang
  );
  const multiStepContext: AddExpenseContextType2 =
    React.useContext(MultiStepFlowContext);
  const [submitting, setSubmitting] = React.useState(false);
  const dispatch = useDispatch();
  const sharePercentagesText = (key: string) => {
    switch (multiStepContext.config.expenseSplitMethod) {
      case 'EQUALLY':
      case 'MANUALLY':
        return '';
      case 'PERCENTAGE':
        return t('expenses.percentage', {
          percentage: multiStepContext.config.participants[key].sharePercentage,
        });
      case 'SHARES':
        return t('expenses.shareValue', {
          count: multiStepContext.config.participants[key].shareSharesNumber,
        });
    }
  };

  const getAmountDetails = () => {
    let amountsList = [];

    Object.values(multiStepContext.config.participants).forEach((contact) => {
      amountsList.push({
        label:
          contact.mobile === userMobile
            ? t('expenses.to') +
              ' ' +
              `${
                showingFirstNameBasedOnLang //TODO: fix name
              }  ${t('expenses.me')}`
            : t('expenses.to') +
              ' ' +
              Util.Functions.returnSplitExpenseDisplayedContactNumber(
                contact.mobile,
                contact.fullName
              ),
        value:
          Util.Functions.MoneyFormat(contact.amount) +
          '  ' +
          sharePercentagesText(contact.mobile),
        type: 'amount',
      });
      amountsList.push({
        label: 'line',
        value: '',
      });
    });
    amountsList.push({
      label: t('expenses.total'),
      value: Util.Functions.MoneyFormat(
        (
          multiStepContext.config.expenseAmount -
          (multiStepContext.config.participants[
            multiStepContext.config.expensePaidByPartyMobile
          ].amount || 0)
        ).toFixed(2)
      ),
      bold: 'true',
      type: 'amount',
    });
    amountsList.push({
      label: 'line',
      value: '',
    });
    return amountsList;
  };
  const onConfirm = async () => {
    setSubmitting(true);
    let shareList;
    if (multiStepContext.config.selectedGroupID === '1') {
      shareList = await addMembersToGroup();
      if (shareList) {
        await createExpense(shareList);
      }
    } else {
      await sendReminder();
    }
    setSubmitting(false);
  };

  const createGroupExpense = async () => {
    try {
      const response = await API.API_Calls.Splitwise.createExpenseShares({
        groupId: multiStepContext.contextData.selectedGroupID,
        ...multiStepContext.contextData.expenseDetails,
        sharesList: multiStepContext.contextData.sharesList,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      multiStepContext.isSucceded.current = true;
      multiStepContext.setActiveStep(4);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const editGroupExpense = async () => {
    try {
      const response = await API.API_Calls.Splitwise.editExpenseShares({
        groupId: multiStepContext.contextData.selectedGroupID,
        ...multiStepContext.contextData.expenseDetails,
        expenseId: multiStepContext.contextData.expenseId,
        sharesList: multiStepContext.contextData.sharesList,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      multiStepContext.isSucceded.current = true;
      multiStepContext.setActiveStep(4);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const addMembersToGroup = async () => {
    let shareList = [];
    let membersList = Object.values(multiStepContext.config.participants).map(
      (contact) => {
        let obj = {
          mobile: contact.mobile,
          memberType: 'USER',
          nickName: contact.fullName,
        };
        return obj;
      }
    );
    try {
      const response = await API.API_Calls.Splitwise.addMemberToExpenseGroup({
        groupId: multiStepContext.config.selectedGroupID,
        addMembersList: membersList,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        //setSubmitting(false);
        return;
      }
      let contact;
      shareList = response.membersDetails.map((member) => {
        contact = multiStepContext.config.participants[member.mobile];
        let obj = {
          shareGroupId: multiStepContext.config.selectedGroupID,
          shareCurrency: 'SAR',
          sharePayToPartyId: multiStepContext.config.expensePaidByPartyId,
          shareMobileNumber: member.mobile,
          shareAmount: Number(contact.amount),
        };
        if (member.userPartyId !== null) {
          obj.sharePartyId = member.userPartyId;
        }
        if (multiStepContext.config.expenseSplitMethod === 'PERCENTAGE') {
          obj.sharePercentage = Number(
            multiStepContext.config.participants[member.mobile].sharePercentage
          );
        }
        if (multiStepContext.config.expenseSplitMethod === 'SHARES') {
          obj.shareSharesNumber = Number(
            multiStepContext.config.participants[member.mobile]
              .shareSharesNumber
          );
        }
        return obj;
      });
      shareList = _.uniqBy(shareList, (element) => element.shareMobileNumber);

      return shareList;
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    return null;
  };

  const createExpense = async (sharesList) => {
    try {
      const response = await API.API_Calls.Splitwise.createExpenseShares({
        expenseAmount: multiStepContext.config.expenseAmount,
        expenseCurrency: multiStepContext.config.expenseCurrency,
        expenseName: multiStepContext.config.expenseName,
        expensePaidByPartyId: multiStepContext.config.expensePaidByPartyId,
        expensePaidByMobileNumber:
          multiStepContext.config.expensePaidByMobileNumber,
        expenseSplitMethod: multiStepContext.config.expenseSplitMethod,
        expenseTransactionId:
          multiStepContext.config?.expense?.expenseTransactionId,
        expenseCreatedByMobileNumber: userMobile,
        expenseCreatedByWalletNumber: wallets[0].id,
        //
        groupId: multiStepContext.config.selectedGroupID,

        sharesList: sharesList,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      multiStepContext.isSucceded.current = true;
      multiStepContext.setConfig({activeStep: 5});
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setSubmitting(false);
  };
  const sendReminder = async () => {
    try {
      const sharesList = multiStepContext.config.shareList.filter((element) => {
        return consumerId !== element.sharePartyId;
      });

      const sendReminderResponse =
        await API.API_Calls.Splitwise.sendExpenseReminder({
          groupId: multiStepContext.config.selectedGroupID,
          expenseId: multiStepContext.config.expense?.expenseId,
          expenseSharesList: sharesList.map((element) => ({
            owesAmount: element.shareAmount,
            userOwesPartyId: element.sharePartyId,
            userOwesToPartyId: element.sharePayToPartyId,
            userOwesMobileNumber: element.shareMobileNumber,
            userOwesToMobileNumber: userMobile,
            owesAmountCurrency: 'SAR',
          })),
        });

      if (sendReminderResponse.errorCode === true) {
        dispatch(
          SetToast(
            API.getErrorMessage(sendReminderResponse.errorCode),
            'danger'
          )
        );
        return;
      }
      multiStepContext.setConfig({activeStep: 5});
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e), 'danger'));
    }
  };
  return (
    <View
      {...getTestId('View.21137a0e-dd86-46e7-b80e-9e910f3e3823')}
      style={{marginHorizontal: AppStylesV2.page_padding}}>
      <Text
        {...getTestId('Text.849d9ae1-23e9-493b-928d-9d3c275dc8a5')}
        color={AppStylesV2.content_paragraph}
        size={6}
        weight={'bold'}>
        {t('expenses.expenseDetails').toUpperCase()}
      </Text>
      <PageSpace
        {...getTestId('PageSpace.aec0248b-38b7-4815-b1f6-7617ac07b8d9')}
      />
      <LabelValue
        data={[
          {
            label: t('expenses.from'),
            value: Util.Functions.returnSplitExpenseDisplayedContactNumber(
              multiStepContext.config.expensePaidByPartyMobile,
              multiStepContext.config.participants[
                multiStepContext.config.expensePaidByPartyMobile
              ].fullName
            ),
          },
          {
            label: 'line',
            value: '',
          },
          {
            label: t('expenses.expenseName'),
            value: multiStepContext.config.expenseName,
          },
          {
            label: 'line',
            value: '',
          },
        ]}
      />
      <PageSpace
        {...getTestId('PageSpace.4343416a-687d-4fc4-90ea-32368d1c189e')}
      />
      <Text
        {...getTestId('Text.796420d7-d8a6-4b2a-9143-475a8c4259e2')}
        color={AppStylesV2.content_paragraph}
        size={6}
        weight={'bold'}>
        {t('expenses.amountDetails').toUpperCase()}
      </Text>
      <PageSpace
        {...getTestId('PageSpace.9de9aaec-81fe-4828-a28d-3f2ec3fe3a10')}
      />
      <LabelValue data={getAmountDetails()} />
      <PageSpace />
      <ConfirmSlider
        isModel={true}
        isDisabled={submitting}
        loading={submitting}
        placeHolder={t('transfer.confirm')}
        onConfirm={onConfirm}
      />
    </View>
  );
};
