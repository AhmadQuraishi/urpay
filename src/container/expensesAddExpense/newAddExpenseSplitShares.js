// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import InputField from '../../components/inputFields/TextInputField';
import {Field} from 'formik';
import {useDispatch, useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Util} from 'urpay/utils';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {AddExpenseSplitShareController} from './newAddExpenseSplitSharesController';
import {AddExpenseContextType2} from './newAddExpense';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {totalAmount: number};
export const AddExpenseSplitShares = React.forwardRef((props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const wallets = useSelector(getUserWallets);
  const multiStepContext: AddExpenseContextType2 =
    React.useContext(MultiStepFlowContext);
  const getParticipantAmount = (
    amount: number,
    mobile: string,
    totalAmounts: number,
    paidBy
  ) => {
    let finalAmount = 0;
    let amountInMoney = Number(
      parseFloat(
        (Number(amount) / 100) * Number(multiStepContext.config.totalAmount)
      ).toFixed(2)
    );
    if (mobile !== paidBy) {
      finalAmount = Number(amountInMoney);
    } else {
      let remainingAmt =
        Number(totalAmounts) - Number(multiStepContext.config.totalAmount);
      let totalAmt = Number(amountInMoney) + Number(remainingAmt.toFixed(2));
      finalAmount = Number(totalAmt.toFixed(2));
    }
    return finalAmount;
  };
  const floor2ToDigits = (num: number) => {
    return parseFloat(num.toString().match(/^-?\d+(?:\.\d{0,2})?/)[0]);
  };
  const getTotalPercentage = (participants) => {
    return Object.values(participants).reduce((totalShares, share) => {
      return (
        totalShares +
        floor2ToDigits(
          Number(
            (parseFloat(share.amount) / 100) *
              Number(multiStepContext.config.totalAmount)
          )
        )
      );
    }, 0);
  };

  const handelMargin = (participants: any, paidBy) => {
    let newParticipants = {...participants};
    const total = Object.values(participants).reduce((sum, element) => {
      return sum + Number(element.amount);
    }, 0);
    if (total > multiStepContext.config.totalAmount) {
      newParticipants[paidBy].amount =
        newParticipants[paidBy].amount -
        (total - multiStepContext.config.totalAmount);
    } else if (total < multiStepContext.config.totalAmount) {
      newParticipants[paidBy].amount =
        newParticipants[paidBy].amount +
        (multiStepContext.config.totalAmount - total);
    }
    return newParticipants;
  };
  const mapPercentageToAmount = (values) => {
    let participants = {...values.participants};
    const totalCoveredAmount = getTotalPercentage(participants);

    Object.keys(participants).forEach((element, index, arr) => {
      participants[element].sharePercentage = participants[element].amount;
      participants[element].amount = getParticipantAmount(
        participants[element].amount,
        participants[element].mobile,
        totalCoveredAmount,
        values.paidBy
      );
    });
    participants = handelMargin(participants, values.paidBy);
    return participants;
  };

  const getTotalShare = (participants) => {
    return Object.values(participants).reduce((total, element) => {
      return total + Number(Number(element.amount).toFixed(2));
    }, 0);
  };

  const getParticipantShareAmount = (
    amount: number,
    mobile: string,
    totalShares: number,
    totalAmounts: number
  ) => {
    let finalShareAmount = 0;

    finalShareAmount = (
      (Number(amount) / totalShares) *
      Number(multiStepContext.config.totalAmount)
    ).toFixed(2);

    return Number(finalShareAmount);
  };

  const mapShareToAmount = (values) => {
    let participants = values.participants;
    const totalShares = getTotalShare(participants);
    Object.keys(participants).forEach((element, index) => {
      participants[element].shareSharesNumber = participants[element].amount;
      participants[element].amount = getParticipantShareAmount(
        participants[element].amount,
        participants[element].mobile,
        totalShares
      );
    });
    participants = handelMargin(participants, values.paidBy);
    return participants;
  };

  const onSubmit = async (values) => {
    return new Promise(async (resolve) => {
      try {
        let participants = values.participants;
        switch (values.method) {
          case 'PERCENTAGE':
            participants = mapPercentageToAmount(values);
            break;
          case 'SHARES':
            participants = mapShareToAmount(values);
            break;
        }
        let paidByPartyId =
          values.participants[values.paidBy].sharePartyId !== undefined
            ? values.participants[values.paidBy].sharePartyId
            : await getPartyID(values.paidBy);
        let newInfo = {
          participants: participants,
          expenseName: values.expenseName,
          expensePaidByPartyId: paidByPartyId ? paidByPartyId : undefined,
          expensePaidByPartyMobile: values.paidBy,
          expenseSplitMethod: values.method,
        };

        if (multiStepContext.config.selectedGroupID === '1') {
          multiStepContext.setConfig({...newInfo, activeStep: 4});
        } else {
          await handleGroup(participants, newInfo, values.paidBy);
        }

        return resolve();
      } catch (e) {
        console.error(e);
        return resolve();
      }
    });
  };

  const handleGroup = async (participants, newInfo) => {
    const shareList = mapListToGroupResponse(
      Object.values(participants),
      newInfo.expensePaidByPartyId,
      newInfo.expensePaidByPartyMobile
    );
    let id;
    if (multiStepContext.config.expense?.id !== undefined) {
      id = await editExpense(shareList, newInfo);
    } else {
      id = await createExpense(shareList, newInfo);
    }
    if (id === undefined) {
      return;
    }
    multiStepContext.isSucceded = true;
    multiStepContext.setConfig({
      ...newInfo,
      expense: {...multiStepContext.config.expense, expenseId: id},
      activeStep: 3,
      shareList,
    });
  };

  const mapListToGroupResponse = (
    list: any,
    paidByPartyId: string,
    paidByMobile: string
  ) => {
    return list.map((element, index) => ({
      shareGroupId: multiStepContext.config.selectedGroupID,
      shareCurrency: 'SAR',
      sharePartyId: element.partyId,
      sharePayToPartyId: paidByPartyId,
      sharePayToMobileNumber: paidByMobile,
      shareMobileNumber: element.isURPay ? undefined : element.mobile,
      shareAmount: Number(element.amount),
      sharePercentage: element.sharePercentage,
      shareSharesNumber: element.shareSharesNumber,
    }));
  };

  const createExpense = async (sharesList, newInfo) => {
    try {
      const response = await API.API_Calls.Splitwise.createExpenseShares({
        groupId: multiStepContext.config.selectedGroupID,
        expenseAmount: multiStepContext.config.expenseAmount,
        expenseCurrency: multiStepContext.config.expenseCurrency,
        expenseName: newInfo.expenseName,
        expensePaidByPartyId: newInfo.expensePaidByPartyId,
        expensePaidByMobileNumber: newInfo.expensePaidByPartyMobile,
        expenseSplitMethod: newInfo.expenseSplitMethod,
        expenseTransactionId: multiStepContext.config?.expenseTransactionId,
        expenseCreatedByMobileNumber: userMobile,
        expenseCreatedByWalletNumber: wallets[0].id,

        //
        sharesList: sharesList,
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }
      return response.body.id;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const editExpense = async (sharesList, newInfo: any) => {
    try {
      const response = await API.API_Calls.Splitwise.editExpenseShares({
        groupId: multiStepContext.config.selectedGroupID,
        expenseAmount: multiStepContext.config.expenseAmount,
        expenseCurrency: multiStepContext.config.expenseCurrency,
        expenseName: newInfo.expenseName,
        expenseId: multiStepContext.config.expense.id,
        expensePaidByPartyId: newInfo.expensePaidByPartyId,
        expensePaidByMobile: newInfo.expensePaidByPartyMobile,
        expenseSplitMethod: newInfo.expenseSplitMethod,
        expenseTransactionId:
          multiStepContext.config?.expense?.expenseTransactionId,
        expenseCreatedByMobileNumber: userMobile,
        expenseCreatedByWalletNumber: wallets[0].id,
        //
        sharesList: sharesList,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      return response.body.expenseId;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getPartyID = async (mobile) => {
    try {
      const response = await API.API_Calls.Authentication.partyIdsByMobile({
        mobileNumber: mobile,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      return response.body.partyId;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const validateFields = (
    validationType: 'mandatory' | 'english',
    value,
    index
  ) => {
    let error = '';
    switch (validationType) {
      case 'mandatory':
        if (!value) {
          error = t('general.pleaseEnter');
        }
        break;
      case 'english':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const engReg = new RegExp('^[a-zA-Z0-9 ]{0,200}$');
          if (engReg.test(value.replace(/\s/g, '')) === false) {
            error = t('general.messages.validValue');
          }
        }
        break;
    }
    return error;
  };

  const returnRemainingLabel = (values, splitOption) => {
    if (Number.isNaN(Number(values))) {
      return 'Invalid Format';
    }
    switch (splitOption) {
      case 'PERCENTAGE':
        return values >= 0
          ? `${t('expenses.remaining')} ${values} %`
          : `${t('expenses.exeeding')} ${Math.abs(values)} %`;
        break;
      case 'SHARES':
        return `${t('expenses.totalShares')} ${values}`;
        break;
      case 'MANUALLY':
        return values >= 0
          ? `${t('expenses.remaining')} ${values}  ${t('general.sar')}`
          : `${t('expenses.exeeding')} ${Math.abs(values)}  ${t(
              'general.sar'
            )}`;
        break;
    }
  };
  const equallyReset = (participants, paidBy) => {
    let newParticipants = {};
    let participantList = Object.values(participants);
    if (
      multiStepContext.config.expense?.expenseId &&
      multiStepContext.config.expenseSplitMethod === 'SHARES'
    ) {
      Object.values(participants).forEach(
        (element) => (newParticipants[element.mobile] = {...element})
      );
    } else {
      let fieldValue = parseFloat(
        Number(multiStepContext.config.totalAmount) / participantList.length
      ).toFixed(2);
      let remainingAmt =
        multiStepContext.config.totalAmount -
        Number(fieldValue) * participantList.length;

      const totalAmt = (Number(fieldValue) + remainingAmt).toFixed(2);

      Object.values(participants).forEach(
        (element) =>
          (newParticipants[element.mobile] = {
            ...element,
            amount:
              paidBy === element.mobile ? totalAmt : fieldValue.toString(),
          })
      );
    }

    return newParticipants;
  };

  const shareReset = (participants) => {
    // method is already decided here
    //
    let newParticipants = {};
    if (
      multiStepContext.config.expense?.expenseId &&
      multiStepContext.config.expenseSplitMethod === 'SHARES'
    ) {
      Object.values(participants).forEach(
        (element) => (newParticipants[element.mobile] = {...element})
      );
    } else {
      Object.values(participants).forEach(
        (element) =>
          (newParticipants[element.mobile] = {...element, amount: '1'})
      );
    }
    return newParticipants;
  };
  const calculateRemaining = (values) => {
    let valuesList = Object.values(values.participants);
    let total;
    switch (values.method) {
      case 'MANUALLY':
        total = valuesList.reduce(
          (currentCalculation, currentItem) =>
            parseFloat(currentCalculation) +
            (currentItem.amount === '' ? 0 : parseFloat(currentItem.amount)),
          0
        );

        return parseFloat(
          multiStepContext.config.expenseAmount - total
        ).toFixed(2);
        break;
      case 'PERCENTAGE':
        total = valuesList.reduce(
          (currentCalculation, currentItem) =>
            parseFloat(currentCalculation) +
            (currentItem.amount === '' ? 0 : parseFloat(currentItem.amount)),
          0
        );
        return parseFloat(Math.round((100 - total) * 100) / 100).toFixed(2);
        break;
      case 'SHARES':
        // this is  for oly text desplay Do not use it for logic
        total = valuesList.reduce(
          (currentCalculation, currentItem) =>
            parseFloat(currentCalculation) +
            (currentItem.amount === '' ? 0 : parseFloat(currentItem.amount)),
          0
        );
        return total;
        break;
    }
  };
  const resetPercentage = (participants, paidBy) => {
    let newParticipants = {};
    if (
      multiStepContext.config.expense?.expenseId &&
      multiStepContext.config.expenseSplitMethod === 'SHARES'
    ) {
      Object.values(participants).forEach(
        (element) => (newParticipants[element.mobile] = {...element})
      );
    } else {
      const fieldValue = parseFloat(
        100 / Object.keys(participants).length
      ).toFixed(2);
      const remainingPercentage =
        100 - Number(fieldValue) * Object.keys(participants).length;
      const totalPercentage = (
        Number(fieldValue) + remainingPercentage
      ).toFixed(2);
      Object.values(participants).forEach(
        (element) =>
          (newParticipants[element.mobile] = {
            ...element,
            amount:
              element.mobile === paidBy
                ? totalPercentage.toString()
                : fieldValue,
          })
      );
    }
    return newParticipants;
  };
  const reset = (
    inistial: boolean = false,
    option: string = 'EQUALLY',
    participants,
    paidby
  ) => {
    switch (option) {
      case 'EQUALLY':
        return equallyReset(participants, paidby);
        break;
      case 'MANUALLY':
        return equallyReset(participants, paidby);
        break;
      case 'PERCENTAGE':
        return resetPercentage(participants, paidby);
        break;
      case 'SHARES':
        return shareReset(participants, paidby);
        break;
      default:
        break;
    }
  };

  return (
    <Form
      {...getTestId('Form.76fc028b-94a7-45c3-913c-9419cf06613d')}
      initialValues={{
        method: multiStepContext.config.expenseSplitMethod || 'EQUALLY',
        paidBy: multiStepContext.config.expensePaidByPartyMobile,
        expenseName: multiStepContext.config.expenseName,
        participants: reset(
          true,
          multiStepContext.config.expenseSplitMethod || 'EQUALLY',
          multiStepContext.config.participants,
          multiStepContext.config.expensePaidByPartyMobile
        ),
      }}
      onSubmit={onSubmit}>
      {({handleSubmit, isSubmitting, values, setFieldValue, errors, dirty}) => {
        return (
          <FormBody
            {...getTestId('FormBody.960b55e6-da27-4b4b-b9c9-d8c015ba0423')}
            handleKeyboard={false}
            backgroundColor={'transparent'}
            withScroll={false}>
            <Text
              {...getTestId('Text.2fd5d124-e90f-434d-a092-f6666c9ea0c1')}
              align={'center'}
              size={8}>
              {t('expenses.amount')}
            </Text>
            <Text
              {...getTestId('Text.42e77386-f92a-4ae4-ab24-e119a772a52c')}
              align={'center'}
              size={40}>
              {Util.Functions.MoneyFormat(
                multiStepContext.config.expenseAmount
              )}
              <Text
                {...getTestId('Text.a404343a-b4c5-48e3-be3b-77c60223ff09')}
                weight={'bold'}
                size={12}
                style={{
                  textAlign: 'center',
                  marginTop: -55,
                }}>
                {' '}
                {t('general.sar')}
              </Text>
            </Text>
            <PageSpace
              {...getTestId('PageSpace.1b4c6453-c89b-42b9-b6e0-5e5a30723266')}
            />
            {values.method !== 'EQUALLY' && (
              <Text
                {...getTestId('Text.2eb54372-7d01-462a-a394-46a26dbc2686')}
                color={
                  Number(calculateRemaining(values)) === 0 ||
                  values.method === 'SHARES'
                    ? AppStylesV2.content_paragraph
                    : AppStylesV2.background_negative
                }
                align={'center'}
                size={3}>
                {returnRemainingLabel(
                  calculateRemaining(values),
                  values.method
                )}
              </Text>
            )}
            <Field
              {...getTestId('Field.cd7c74da-7d80-4b5c-b429-9b6cb82457b2')}
              name={'expenseName'}
              type={'text'}
              label={t('expenses.expenseName')}
              keyboardType={'default'}
              component={InputField}
              maxLength={40}
              placeholder={t('beneficiaries.pleaseEnter')}
              validate={validateFields.bind(this, 'mandatory')}
            />
            <PageSpace
              {...getTestId('PageSpace.d859ee4c-4c0d-4724-9e32-780914830a8c')}
            />
            <View
              {...getTestId('View.2079aa52-f402-4ac3-8ab4-a2a797385e99')}
              style={[props.style]}>
              <AddExpenseSplitShareController
                {...getTestId(
                  'AddExpenseSplitShareController.764bb059-f8ca-4ea8-93f6-6408942909d2'
                )}
                ref={ref}
                calculateRemaining={calculateRemaining}
                reset={reset}
              />
            </View>
            <PageSpace
              {...getTestId('PageSpace.836d458f-f1c0-4db6-bcf4-12f248ce9301')}
              size={80}
            />
          </FormBody>
        );
      }}
    </Form>
  );
});
