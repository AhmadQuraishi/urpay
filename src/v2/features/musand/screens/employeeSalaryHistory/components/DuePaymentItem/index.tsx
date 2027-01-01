import React, {useCallback} from 'react';
import CellView from 'src/v2/components/molecules/cellView';
import {useTheme} from 'src/Theme/useTheme';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {getTranslatedSalaryType} from '../../../../utils/utils';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {Util} from 'urpay/utils/index';
import moment from 'moment';
import {DuePaymentItemProps} from './types';

const DuePaymentItem = ({payment, payDetails, navigation}: DuePaymentItemProps) => {
  const {AppStylesV2} = useTheme();
  const userWallets = useSelector(getUserWallets);
  const paidAmount = payment?.paidAmount ?? '';
  const dateLabel = payment?.dueDate
    ? moment(payment.dueDate, 'DD-MM-YYYY').format('MMM DD')
    : '';

  const onPress = useCallback(() => {
    navigation.navigate(PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS, {
      walletNumber: userWallets?.[0]?.id,
      referenceId: payment?.transactionReferenceId ?? payment?.transactionId,
      txnType: Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER,
      hideActions: true,
    });
  }, [navigation, userWallets, payment]);

  return (
    <CellView
      id={String(payment?.transactionId ?? payment?.id ?? Math.random())}
      title={getTranslatedSalaryType(payDetails?.salaryType)}
      subtitle={{key: 'OutgoingTransfer.Status'}}
      status={dateLabel}
      amount={paidAmount}
      amountColor={AppStylesV2.content_negative}
      avatar={{
        iconName: 'transfer#LocalTransfer',
        fill: AppStylesV2.content_action,
        backgroundColor: AppStylesV2.primary_100,
      }}
      cellViewStyle={{
        backgroundColor: 'transparent',
        shadowOpacity: 0,
        elevation: 0,
      }}
      onPress={onPress}
    />
  );
};

export default DuePaymentItem;
