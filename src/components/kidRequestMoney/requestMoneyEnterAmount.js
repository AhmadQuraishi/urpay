
import getTestId from 'urpay/utils/getTestId';
import React, {useImperativeHandle} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import Text from '../../components/TextV2';
import styles from './style';
import {CostumeKeyboard} from '../../components/CostumKeyboard';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  addContact: () => void,
  values: Object,
};

export const RequestMoneyEnterAmount = React.forwardRef((props: Props, ref) => {

  const { AppStylesV2 }  = useTheme()
  const style = useStyle(styles)
  const userWallets = useSelector(getUserWallets);
  const userMobile = useSelector(getUserMobile);

  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const [amount, setAmount] = React.useState(
    Number(multiStepContext.contextData.amount),
  );

  const [submitting, setSubmitting] = React.useState(false);
  const costumeKeyboardRef = React.useRef();
  const dispatch = useDispatch();

  const onConfirm = async () => {
    setSubmitting(true);

    let values = amount;

    try {
      const response = await API.API_Calls.MoneyRequest.moneyRequestValidate({
        amount: parseFloat(amount),
        requesterMobileNumber: userMobile,
        requesterWalletNumber: userWallets[0].id,
        transactionRequestType:
          Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MONEY_REQUEST,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      const txnAmt = parseFloat(values);
      const txnVat = 0;
      const feeCategory = 0;
      const feePercentage = 0;
      const txnFee = 0;
      //get total and correct fee amount
      const calculation = Util.Functions.CalculateFees({
        category: feeCategory,
        percentage: feePercentage,
        txnAmt: txnAmt,
        vatAmt: txnVat,
        feeAmt: txnFee,
      });

      multiStepContext.setContextData({
        ...multiStepContext.contextData,
        amount: Util.Functions.MoneyFormatRemove(`${values}`),
        txnAmt: txnAmt,
        vatAmt: txnVat,
        feeAmt: calculation.fee,
        total: calculation.total,
      });
      multiStepContext.setActiveStep(1);
      return;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }

    setSubmitting(false);
  };

  const onInputChange = (value) => {
    multiStepContext.setContextData({
      ...multiStepContext.contextData,
      amount: Util.Functions.MoneyFormatRemove(`${value}`),
    });
    setAmount(value);
  };

  const validateAmount = () => {
    if (Number(amount) <= 0 || amount === undefined || amount === '') {
      return;
    } else {
      onConfirm();
    }
  };

  useImperativeHandle(ref, () => ({
    nextStep() {
      validateAmount();
    },
  }));

  return (
    <View

{...getTestId('View.cbd7c679-5721-4c50-8219-d77b37af0fa1')}
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
      <View

{...getTestId('View.cd6695c9-e09a-44b6-93a5-a6098db774fe')}
        style={{
          flex: 1,
          alignItems: 'flex-start',
          flexDirection: 'row',
          marginBottom: 25,
        }}>
       <Text

{...getTestId('Text.3cbb4edb-9195-4b0f-8af1-a66b8dd536ae')}
          size={32}
          weight={'bold'}
          color={AppStylesV2.content_paragraph}
          style={style.currencyLabel2}>
          {t('general.sar')}
        </Text>
        <Text

{...getTestId('Text.ff213066-e843-45b0-a302-abda9a1abd82')}
          weight={'bold'}
          size={42}
          style={{marginRight: 3}}
          color={
            Number.isNaN(Number(amount)) || Number(amount) === 0
              ? AppStylesV2.border_default
              : AppStylesV2.content_heading
          }>
          {Number.isNaN(Number(amount)) || Number(amount) === 0
            ? Util.Functions.MoneyFormat(amount)
            : amount}
        </Text>


      </View>

      <View

{...getTestId('View.77c4b4b9-f1d5-4846-9143-30869df32191')}
        style={{
          width: '100%',
          alignItems: 'center',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}>
        <CostumeKeyboard

{...getTestId('CostumeKeyboard.80371d43-d3a9-4df9-90cd-09e881f3d221')}
          ref={costumeKeyboardRef}
          onTextChange={onInputChange}
          withDot={true}
          maxLength={6}
          initialValue={
            Number.isNaN(Number(amount)) || Number(amount) === 0
              ? ''
              : `${Number(multiStepContext.contextData.amount)}`
          }
        />
      </View>
    </View>
  );
});
