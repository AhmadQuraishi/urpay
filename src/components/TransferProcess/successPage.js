
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {SliderModal} from '../SliderModal';
import {TransferProcessContext} from './index';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SuccessfulTopUp} from '../topUp.success/successfulTopUp';
import type {TransferProcessContextTypes, TransferProcessType} from './index';

import {LOGIN_STATUS} from 'urpay/redux/redux.actions';
import {
  getUserConsumerName,
  getUserWallets,
  getLoginStatus,
} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  txnId: string,
  close: () => void,
  transferType: TransferProcessType,
};
export const TransferProcess_SuccessPage = (props: Props) => {
  const { AppStylesV2 } = useTheme()
  const {t} = useTranslation();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const userConsumerName = useSelector(getUserConsumerName);
  const LoginStatus = useSelector(getLoginStatus);
  const passCodeModalRef = React.useRef();
  const TransferProcess: TransferProcessContextTypes = React.useContext(
    TransferProcessContext,
  );
  const {height} = Util.Functions.GetDeviceDimensions();
  const date = Util.Functions.DateTimeFormat(new Date(), true);
  React.useEffect(() => {
    getWalletDetails();
  }, []);

  const getWalletDetails = async () => {
    try {
      await Util.SharedProcess.GetWalletDetails(userWallets[0].id);
    } catch (e) {}
  };

  const share = () => {
    let type;
    switch (props.transferType) {
      case 'toMerchant':
        type = Util.Functions.GetTxnType(
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
        );
        break;
      case 'toWallet':
      case 'toMobile':
        type = Util.Functions.GetTxnType(
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
        );
        break;
    }
    let message = Util.Functions.ShareTransaction({
      name: userConsumerName,
      type: type,
      amount:
        Util.Functions.MoneyFormat(TransferProcess.txnDetails.total) +
        ' ' +
        t('general.sar'),
      date: date,
      reference: props.txnId,
    });
    Util.Functions.Share(message);
  };

  const splitBill = () => {
    navigation.reset({
      index: 0,
      routes: [
        {
          name: PrivateRoutes.DASHBOARD.SPLIT_BILL,
          params: {id: props.txnId},
        },
      ],
    });
  };

  const actionsList = () => {
    switch (props.transferType) {
      case 'toMerchant':
        return [
          {label: t('general.share'), icon: 'Share', action: share},
          ...(LoginStatus === LOGIN_STATUS.USER_LOGGED_IN
            ? [
                {
                  label: t('general.split'),
                  icon: 'SplitBill',
                  action: splitBill,
                },
              ]
            : []),
        ];
      default:
        return [{label: t('general.share'), icon: 'Share', action: share}];
    }
  };

  const messageGenerator = React.useCallback(() => {
    switch (props.transferType) {
      case 'requestMoney':
      case 'bulkRequest':
      case 'splitBill':
        return 'transfer.messages.4';
      case 'issueNewCard':
        return 'transfer.messages.5';
      case 'internationalBenef':
        return 'transfer.messages.6';
      default:
        return 'transfer.messages.11';
    }
  }, [props.transferType]);

  const getTxnType = () => {
    switch (props.transferType) {
      case 'issueNewCard':
        return 'issueNewCard';
      case 'internationalBenef':
      case 'betweenCards':
        return props.transferType;
      default:
        return 'transfer';
    }
  };

  return (
    <SliderModal

{...getTestId('SliderModal.f6816407-d6b2-44d9-9170-1e33e6578620')}
      ref={passCodeModalRef}
      onClose={props.close}
      bgColor={AppStylesV2.background_light}
      heightSizes={[height]}
      selectedHeightIndex={1}
      isModal={false}>
      <View
{...getTestId('View.c7e9c5f6-e555-4af1-bc91-aa703bdb681d')}
 style={{marginTop: 100, marginHorizontal: AppStylesV2.page_padding}}>
        <SuccessfulTopUp

{...getTestId('SuccessfulTopUp.b1cafb2d-907b-43fa-9bb3-9d21b1ccaa85')}
          amount={Util.Functions.MoneyFormat(TransferProcess.txnDetails.total)}
          close={props.close}
          message={t(messageGenerator())}
        />
      </View>
      {/*<Pages_SuccessPage
        amt={Util.Functions.MoneyFormat(TransferProcess.txnDetails.total)}
        id={props.txnId}
        date={date}
        currency={props.currency}
        closeAction={props.close}
        type={getTxnType()}
        tabsActions={actionsList()}
        actionButton={[
          {
            label: t('transfer.done'),
            action: props.close,
          },
        ]}
        message={t(messageGenerator())}
      />*/}
    </SliderModal>
  );
};
