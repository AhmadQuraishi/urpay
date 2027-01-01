// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useImperativeHandle} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import LabelValue from '../../components/LabelValue/labelValue';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Util} from 'urpay/utils';
import i18n from 'i18next';
import API from '../../api';

import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserConsumerName,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const RequestMoneyConfirmation = React.forwardRef(
  (props: Props, ref): React.Node => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();

    const userWallets = useSelector(getUserWallets);
    const userMobile = useSelector(getUserMobile);
    const consumerName = useSelector(getUserConsumerName);

    const multiStepContext = React.useContext(MultiStepFlowContext);
    const [submitting, setSubmitting] = React.useState(false);
    const language = i18n.language;
    const dispatch = useDispatch();

    const onConfirm = async () => {
      setSubmitting(true);

      try {
        const response = await API.API_Calls.MoneyRequest.moneyRequestCreate({
          amount: parseFloat(multiStepContext.contextData.amount),
          currency: 'SAR',
          transactionPurpose: '001',
          requesterMobileNumber: userMobile,
          requesterWalletNumber: userWallets[0].id,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MONEY_REQUEST,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        multiStepContext.setActiveStep(2);
        return;
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }

      setSubmitting(false);
    };

    useImperativeHandle(ref, () => ({
      nextStep() {
        if (!submitting) {
          onConfirm();
        }
      },
    }));

    return (
      <View
        {...getTestId('View.650564b7-56bf-4ae9-8568-c0856b440f87')}
        style={{marginHorizontal: AppStylesV2.page_padding}}>
        <LabelValue
          data={[
            {
              label: t('transfer.from'),
              value: consumerName[language] ?? consumerName.en,
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('kidDashboard.requestMoney.amount'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.contextData.amount
              ),
              type: 'amount',
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('transfer.fee'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.contextData.feeAmt
              ),
              type: 'amount',
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('transfer.vat'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.contextData.vatAmt
              ),
              type: 'amount',
            },
            {
              label: 'line',
              value: '',
            },
            {
              label: t('transfer.total'),
              value: Util.Functions.MoneyFormat(
                multiStepContext.contextData.total
              ),
              type: 'amount',
            },
          ]}
        />

        <PageSpace
          {...getTestId('PageSpace.7ddcb82b-443e-405e-b646-ce3048ac644d')}
        />
      </View>
    );
  }
);
