// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import Pages_EnterAmt from '../Pages.EnterAmount';
import {SliderModal} from '../SliderModal';
import {Util} from 'urpay/utils';
import type {TransferProcessContextTypes, TransferProcessType} from './index';
import {TransferProcessContext} from './index';
import {useTranslation} from 'react-i18next';
import type {EnterAmountActionType} from '../Pages.EnterAmount';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  close: () => void,
  txnType: TransferProcessType,
  onMoneyEntered: EnterAmountActionType,
  showIncludeFeesSwitch: boolean,
  headerTitle: string,
};
export const TransferProcess_EnterAmt = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const TransferProcess: TransferProcessContextTypes = React.useContext(
    TransferProcessContext
  );
  const topUpModalRef = React.useRef();
  const {t} = useTranslation();
  const {height} = Util.Functions.GetDeviceDimensions();

  const closeTopUpModal = React.useCallback(() => {
    topUpModalRef.current.onClose();
  }, []);

  /*
      used to get txn type. used in enter amount to get txn consumed limit
       */
  const getTxnType = () => {
    switch (props.txnType) {
      case 'toMobile':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE;
      case 'toMerchant':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR;
      case 'toWallet':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET;
      case 'requestMoney':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST;
      case 'toBeneficiary':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE;
      case 'internationalBenef':
        return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM;
      default:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY;
    }
  };

  return (
    <SliderModal
      {...getTestId('SliderModal.83fa495d-b0e3-43b2-ac00-673f2a93e39a')}
      ref={topUpModalRef}
      onClose={props.close}
      bgColor={AppStylesV2.background_light}
      heightSizes={[height]}
      selectedHeightIndex={1}
      isModal={false}>
      <Pages_EnterAmt
        {...getTestId('Pages_EnterAmt.d2323f4f-81ad-436c-9999-c1f7df23fc5e')}
        headerTitle={props.headerTitle}
        txnType={getTxnType()}
        message={
          TransferProcess.notURPayCustomer ? t('transfer.messages.2') : null
        }
        showAccountInfo={true}
        amount2Currency={TransferProcess.moneyGramDetails?.currency}
        action={props.onMoneyEntered}
        disableButton={TransferProcess.sendToDetails === null}
        showIncludeFeesToggle={props.showIncludeFeesSwitch}
        closeAction={closeTopUpModal}
        exchangeRate={TransferProcess.moneyGramDetails?._exchangeRate}
      />
    </SliderModal>
  );
};
