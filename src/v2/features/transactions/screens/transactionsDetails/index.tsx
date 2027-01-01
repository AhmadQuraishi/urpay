import React, {useMemo} from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import {useRoute} from '@react-navigation/native';
import {useSelector, useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useTransactionDetailsController from './useController';
import {getUserTierCode} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import CardTransactionInfo from 'src/v2/features/transactions/components/molecules/cardTransactionInfo';
import {useTransactionActionsController} from 'src/v2/features/transactions/components/molecules/CardTransactionActions/useController';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import AddExpenseModal from 'src/v2/features/transactions/components/modal/AddExpenseModal';
import View from 'src/v2/components/atoms/view';
import CancelTransactionAlertModal from 'src/v2/features/transactions/components/modal/CancelTransactionAlertModal';
import H2HCancelTransactionAlertModal from 'src/v2/features/transactions/components/modal/H2HCancelTransactionAlertModal';
import H2HAmendTransactionAlertModal from 'src/v2/features/transactions/components/modal/H2HAmendTransactionAlertModal';
import WesternUnionCancelModal from 'src/v2/features/transactions/components/modal/WesternUnionCancelModal';
import SliderModalCancelTransfer from 'src/v2/features/transactions/components/modal/SliderModalCancelTransfer';
import languageUtil from 'urpay/utils/languageUtil';
import ActionBar from 'src/v2/components/organisms/actionBar';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import QattaSplitPopup from 'src/v2/features/transactions/components/modal/QattaSplitPopup';
import MgResolveAlert from 'src/v2/features/transactions/components/molecules/MgResolveAlert';
import TransactionShareSheet, {
  TransactionShareSheetRef,
} from 'src/v2/features/transactions/components/modal/TransactionShareSheet';
import {
  getTransferStatusConfig,
  isInternationalTransaction,
  parseAmountFromString,
} from 'src/v2/features/transactions/utils/utils';
import DeliveryStatusBar from 'src/v2/components/molecules/deliveryStatusBar';
import {useTheme} from 'src/Theme/useTheme';
import {INTERNATIONAL_TRANSFER_STATUS} from 'src/v2/features/transactions/constants/constants';

const TRANSFER_STATUS_ICONS = ['sendMessage#revamp', 'pending#revamp', 'TickV4'];

interface RouteParams {
  referenceId: string;
  walletId?: string;
  txnType?: string;
  surveyTemplate?: string;
  hideActions?: boolean;
  cashbackReward?: {value: number; currency: string};
}

const TransactionsDetails = () => {
  const route = useRoute();
  const {referenceId, txnType, walletId, hideActions, cashbackReward} =
    route.params as RouteParams;
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const tierCode = useSelector(getUserTierCode);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const isEnriched = useMemo(
    () =>
      [
        Util.Constants.TIER_CODES.FULL,
        Util.Constants.TIER_CODES.PAYROLL,
        Util.Constants.TIER_CODES.PREMIUM,
      ].includes(tierCode) && !walletId,
    [tierCode, walletId]
  );

  let {mappedData, loading, loadTransaction, surveyType, musandSalaryDetails} =
    useTransactionDetailsController({
      referenceId: referenceId,
      walletNumber: walletId,
      enriched: isEnriched,
      txnType: txnType,
      cashbackReward,
    });

  const transferStatus = getTransferStatusConfig(
    mappedData?.transaction?.consumerTransactionInfo?.status ===
      INTERNATIONAL_TRANSFER_STATUS.ON_HOLD
      ? INTERNATIONAL_TRANSFER_STATUS.ON_HOLD
      : mappedData?.transaction?.externalTransactionStatus
  );
  const transferStatusColor = transferStatus
    ? AppStylesV2[transferStatus.colorKey]
    : undefined;

  const helpAndSupportFlag = useMemo(
    () =>
      Util.Functions.IsItemEntitled(
        Util.Constants.ITEM_ENTITLEMENTS.HELP_AND_SUPPORT
      )?.entitled === false,
    []
  );

  const {
    actionConfigs,
    addExpenseRef,
    cancelTransFastRef,
    cancelRefWU,
    cancelModalRef,
    cancelTransaction,
    openResolve,
    shareInternationalRef,
    actionsList,
    getTransactionDetails,
    handleQattaNavigation,
    qattaRef,
    cancelRefH2H,
    amendRefH2H,
  } = useTransactionActionsController({
    mappedData,
    helpAndSupportFlag,
    onRefresh: loadTransaction,
    isEnriched,
    surveyType,
    musandSalaryDetails,
  });
  const transactionDetails = useMemo(
    () => ({
      id: referenceId,
      merchantName: languageUtil.translate({
        en: mappedData?.transaction?.counterpartPartyNameEn,
        ar: mappedData?.transaction?.counterpartPartyNameAr,
      }),
      amount: (mappedData?.transaction?.amount as any)?.valueWithVatAndFee,
    }),
    [referenceId, mappedData?.transaction]
  );

  const showResolveAlert = useMemo(
    () => actionsList.indexOf(Util.Constants.ACTIONS_LIST.RESOLVE) > -1,
    [actionsList]
  );

  const transformedData = useMemo(() => {
    const transformItem = (item: any, index: number, prefix: string) => {
      const parsedAmount = parseAmountFromString(item.value1);
      const id = `${prefix}-${index}`;

      if (parsedAmount) {
        return {
          id,
          title: item.key1,
          amount: parsedAmount.amount,
          currency: parsedAmount.currency,
          amountProps: {
            amount: parsedAmount.amount,
            textColor: viewStyle.content_heading,
          },
        };
      }

      const subtitle =
        typeof item.value1 === 'function' ? item.value2 : item.value1;
      const isCopyableSubtitle = item.copyable && typeof subtitle === 'string';

      return {
        id,
        title: item.key1,
        subtitle: isCopyableSubtitle ? undefined : subtitle,
        ...(isCopyableSubtitle && {
          button: {
            iconName: 'CopyOutlineTransaction',
            fill: viewStyle.button_action,
            type: 'text_action',
            label: subtitle,
            onPress: () => {
              if (typeof subtitle === 'string') {
                Clipboard.setString(subtitle);
                dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
              }
            },
          },
        }),
      };
    };

    const topItems =
      mappedData?.topContainer?.map((item, index) =>
        transformItem(item, index, 'top')
      ) || [];

    const bottomItems =
      mappedData?.bottomContainer?.map((item, index) =>
        transformItem(item, index, 'bottom')
      ) || [];

    return [...topItems, ...bottomItems];
  }, [mappedData?.topContainer, mappedData?.bottomContainer]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopTransactions.Dets.Title'},
        closeIndicator: 'POP',
      }}
      screenLoader={loading}>
      <View style={viewStyle.containerInfo}>
        {mappedData?.transactionTransformed && (
          <CardTransactionInfo
            data={mappedData.transactionTransformed}
            skeleton={loading}
          />
        )}
      </View>

      <PageSpace size={24} />
      {!hideActions && !cashbackReward && (
        <ActionBar actionItems={actionConfigs as any} />
      )}

      {isInternationalTransaction(
        mappedData?.transaction?.transactionRequestType
      ) &&
        transferStatus && (
        <View style={viewStyle.statusContainer}>
          <DeliveryStatusBar
            titleLabel={{key: 'TransactionProgress.Status.Hint'}}
            statusLabel={transferStatus.label}
            statusColor={transferStatusColor}
            statusBackgroundColor={AppStylesV2[transferStatus.backgroundColorKey]}
            activeColor={transferStatusColor}
            inactiveColor={AppStylesV2.border_default}
            steps={TRANSFER_STATUS_ICONS.length}
            icons={TRANSFER_STATUS_ICONS}
            reachedIndex={
              transferStatus.percentage >= 100
                ? 2
                : transferStatus.percentage >= 50
                  ? 1
                  : 0
            }
          />
        </View>
      )}

      {transformedData.length > 0 && (
        <CardDetails
          data={transformedData}
          cellType={CellType.KEY_VAL_CELL_VIEW}
          style={viewStyle.containerAction}
          skeleton={loading}
        />
      )}

      <AddExpenseModal
        ref={addExpenseRef}
        transactionDetails={transactionDetails}
      />

      <CancelTransactionAlertModal
        ref={cancelTransFastRef}
        nextStep={cancelTransaction}
      />

      {mappedData?.transaction && (
        <>
          <H2HCancelTransactionAlertModal
            ref={cancelRefH2H}
            transactionDetails={mappedData.transaction}
            onSuccess={loadTransaction}
          />
          <H2HAmendTransactionAlertModal
            ref={amendRefH2H}
            transactionDetails={mappedData.transaction}
            onSuccess={loadTransaction}
          />
        </>
      )}

      {mappedData?.transaction && (
        <WesternUnionCancelModal
          transactionDetails={mappedData.transaction}
          ref={cancelRefWU}
          onSuccess={loadTransaction}
        />
      )}

      <SliderModalCancelTransfer
        ref={cancelModalRef}
        id={mappedData?.id}
        getTransactionDetail={() => {
          setTimeout(loadTransaction, 5000);
        }}
      />

      <PageSpace />
      {showResolveAlert && <MgResolveAlert openResolve={openResolve as any} />}
      <PageSpace size={24} />
      {getTransactionDetails && (
        <TransactionShareSheet
          ref={shareInternationalRef}
          transactionDetails={getTransactionDetails}
        />
      )}

      <QattaSplitPopup
        onIconPressed={handleQattaNavigation}
        onSuccess={loadTransaction}
        ref={qattaRef}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(TransactionsDetails);
