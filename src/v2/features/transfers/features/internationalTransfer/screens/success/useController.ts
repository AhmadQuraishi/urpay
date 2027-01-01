import { useCallback, useMemo, useRef } from 'react';
import { useNavigation, StackActions } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useInternationalTransferContext } from '../../context/useInternationalTransferContext';
import { Util } from 'urpay/utils';
import { ModalRoutes } from 'src/v2/routes/RoutesList';
import {
  buildReceiverName,
  buildPdfShareData,
} from '../../utils/transferUtils';
import { mtoFactory } from 'src/v2/features/transfers/business/factories';
import { useVoucherEligibility } from '../../hooks/useVoucherEligibility';
import { getUserConsumerName, getUserWallets } from 'src/redux/redux.selectors';
import { IBeneficiaryDetailsResponse } from 'src/v2/features/transfers/business/types';
import { TransferJourneyMode } from '../../types';

export const useController = () => {
  const context = useInternationalTransferContext();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const modalRef = useRef<any>(null);
  const userConsumerName = useSelector(getUserConsumerName);
  const userWallets = useSelector(getUserWallets);

  // Get data from context
  const beneficiaryDetails = context?.states?.beneficiaryDetails;
  const transferOption = context?.states?.selectedMtoId;
  const resultData = context?.states?.resultData || {};
  const fromSAR = context?.states?.fromSAR ?? true;
  const walletName = context?.states?.walletName;

  const totalAmount = useMemo(() => {
    return resultData.TotalAmount ?? 0;
  }, [resultData.TotalAmount]);

  const vCashUsed = useMemo(
    () => resultData.vCashAmount ?? 0,
    [resultData.vCashAmount]
  );

  const walletAmount = useMemo(
    () => resultData.netAmount?.value ?? 0,
    [resultData.netAmount?.value]
  );

  // Use voucher eligibility hook
  const { voucherDetails } = useVoucherEligibility({
    beneficiaryDetails,
    transferOption,
    resultData,
  });

  // Format amount - use resultData first, fallback to context amounts
  const [integerPart, fractionalPart] = useMemo(() => {
    let amount: number | undefined;

    if (fromSAR) {
      // For SAR transfers, use sendAmtTotal from resultData, or fallback to sendAmountIncludeFeesAndVat from context
      amount =
        resultData.sendAmtTotal ?? context?.states?.sendAmountIncludeFeesAndVat;
    } else {
      // For foreign currency transfers, use receivedAmt from resultData, or fallback to receiveAmountIncludeFeesAndVat from context
      amount =
        resultData.receivedAmt ??
        context?.states?.receiveAmountIncludeFeesAndVat;
    }

    return Util.Functions.MoneyFormat(amount || 0).split('.');
  }, [
    fromSAR,
    resultData.sendAmtTotal,
    resultData.receivedAmt,
    context?.states?.sendAmountIncludeFeesAndVat,
    context?.states?.receiveAmountIncludeFeesAndVat,
  ]);

  // Build receiver name using business layer
  const receiverName = useMemo(
    () => (beneficiaryDetails ? buildReceiverName(beneficiaryDetails) : ''),
    [beneficiaryDetails]
  );

  // Build transaction details using the MTO adapter directly
  // resultData doesn't always carry the amounts/currency (e.g. H2H) - fall back to context
  const transactionDetails = useMemo(() => {
    if (!beneficiaryDetails || !transferOption) return {};

    const adapter = mtoFactory.getAdapter(transferOption);
    if (!adapter.buildTransactionDetails) return {};

    return adapter.buildTransactionDetails({
      beneficiaryDetails,
      resultData: {
        ...resultData,
        sendAmt: resultData.sendAmt ?? context?.states?.sendAmountIncludeFeesAndVat,
        receivedAmt:
          resultData.receivedAmt ?? context?.states?.receiveAmountIncludeFeesAndVat,
        receivedCurrency:
          resultData.receivedCurrency ??
          context?.states?.receiverCurrency?.currencyIso3Code,
      },
      receiverName,
      walletName,
      t,
    });
  }, [
    beneficiaryDetails,
    transferOption,
    resultData,
    receiverName,
    walletName,
    t,
    context?.states?.sendAmountIncludeFeesAndVat,
    context?.states?.receiveAmountIncludeFeesAndVat,
    context?.states?.receiverCurrency?.currencyIso3Code,
  ]);

  const share = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const done = useCallback(async () => {
    const rootNavigation = navigation.getParent() ?? navigation;

    if (voucherDetails) {
      const gameParams = {
        mto: transferOption || '',
        transactionId: resultData.urpayReference || '',
        transactionAmount: Number(resultData.sendAmt || 0),
        campaignId: voucherDetails.campaignId || '',
        deliveryOption:
          context?.states?.deliveryOption ||
          beneficiaryDetails?.deliveryOption ||
          '',
        countryCode:
          context?.states?.receiverCountry?.countryCode ||
          beneficiaryDetails?.countryCode ||
          '',
        gameType: voucherDetails.gameType || '',
        voucherValue: voucherDetails.voucherValue || 0,
        voucherName: voucherDetails.voucherName || '',
      };

      rootNavigation.dispatch(
        StackActions.replace(
          ModalRoutes.REMITTANCE.INTERNATIONAL_TRANSFER_GAME,
          gameParams
        )
      );
    } else {
      // Exit the flow entirely: pops the InternationalTransfer route off the
      // host navigator and lands on the screen that opened the transfer,
      // instead of stepping back through the flow's own steps. Goes through
      // the multi-step context because only it can target the host navigator
      // explicitly - a goBack()/pop dispatched from this screen's own
      // navigation is handled by the flow's inner step-navigator and lands
      // back on OTP.
      context?.exitFlow?.();
    }
  }, [
    voucherDetails,
    transferOption,
    resultData.urpayReference,
    resultData.sendAmt,
    beneficiaryDetails,
    navigation,
    context,
  ]);

  const descriptionLabel = useMemo(() => {
    return transferOption === Util.Constants.TRANSFER_OPTIONS.WU
      ? t('IntTransfer.ShareTrans.WULabel')
      : t('IntTransfer.ShareTrans.Label');
  }, [transferOption, t]);

  const currencyLabel = useMemo(() => {
    return fromSAR ? t('general.sar') : resultData.receivedCurrency;
  }, [fromSAR, resultData.receivedCurrency, t]);

  // Get delivery option label - use consolidated fields from context
  const deliveryOptionLabel = useMemo(() => {
    const countryCode =
      context?.states?.receiverCountry?.countryCode ||
      beneficiaryDetails?.countryCode;
    const deliveryOption =
      context?.states?.deliveryOption || beneficiaryDetails?.deliveryOption;
    if (!countryCode || !deliveryOption || !transferOption) {
      return '';
    }
    return Util.Functions.GetDeliveryOptionLabelValue(
      countryCode,
      deliveryOption,
      transferOption
    );
  }, [
    context?.states?.receiverCountry?.countryCode,
    context?.states?.deliveryOption,
    beneficiaryDetails?.countryCode,
    beneficiaryDetails?.deliveryOption,
    transferOption,
  ]);

  const accountHolderName = useMemo(() => {
    return beneficiaryDetails?.accountHolderName;
  }, [beneficiaryDetails]);

  // Get countryCode from context (receiverCountry) - calculated from context, changeable via setValues
  const countryCode = useMemo(() => {
    return (
      context?.states?.receiverCountry?.countryCode ||
      beneficiaryDetails?.countryCode
    );
  }, [context?.states?.receiverCountry?.countryCode, beneficiaryDetails]);

  const accountNumber = useMemo(() => {
    return beneficiaryDetails?.accountNumber;
  }, [beneficiaryDetails]);

  const sentToSubtitle = useMemo(() => {
    return `${currencyLabel} - ${deliveryOptionLabel}`;
  }, [currencyLabel, deliveryOptionLabel]);

  // Build PDF share data using utility function
  // Pass fallback amounts and context values to ensure PDF has correct values
  const pdfShareData = useMemo(
    () =>
      buildPdfShareData({
        beneficiaryDetails:
          beneficiaryDetails || ({} as IBeneficiaryDetailsResponse),
        transferOption: transferOption || '',
        resultData,
        receiverName,
        userConsumerName,
        receiveAmount: context?.states?.receiveAmount,
        sarAmountIncludeFees: fromSAR
          ? context?.states?.sendAmountIncludeFeesAndVat
          : undefined,
        foreignAmountIncludeFees: fromSAR
          ? undefined
          : context?.states?.receiveAmountIncludeFeesAndVat,
        fees: context?.states?.fees,
        vat: context?.states?.vat,
        deliveryOption: context?.states?.deliveryOption,
        paymentReferenceValue:
          context?.states?.paymentReferenceValue ?? resultData.urpayReference,
        paymentSourceValue: context?.states?.paymentSourceValue,
        isGlobalWallet:
          context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET,
      }),
    [
      beneficiaryDetails,
      transferOption,
      resultData,
      receiverName,
      userConsumerName,
      context?.states?.sendAmountIncludeFeesAndVat,
      context?.states?.receiveAmountIncludeFeesAndVat,
      context?.states?.fees,
      context?.states?.vat,
      context?.states?.deliveryOption,
      context?.states?.journeyMode,
    ]
  );

  return {
    integerPart,
    fractionalPart,
    descriptionLabel,
    currencyLabel,
    referenceNumber: resultData.referenceNumber,
    done,
    share,
    transactionDetails,
    pdfShareData,
    modalRef,
    transferOption,
    accountHolderName,
    countryCode,
    accountNumber,
    sentToSubtitle,
    totalAmount,
    vCashUsed,
    walletAmount,
  };
};
