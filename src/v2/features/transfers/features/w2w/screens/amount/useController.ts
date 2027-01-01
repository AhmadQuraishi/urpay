import * as React from 'react';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/core';
import {useSelector, useDispatch} from 'react-redux';
import {Util} from 'urpay/utils/index';
import {getUserAvailableBalance, getUserWallets} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import API from 'src/api';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

type InsufficientBalanceModalRef = BottomSheetRef;

export type AmountRouteParams = {
  contact?: any;
  mobile?: string;
  beneficiaryName?: string;
  editMode?: boolean;
  fromConfirm?: boolean;
};

export const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<Record<string, AmountRouteParams>, string>>();
  const dispatch = useDispatch();
  const amountSuggestions = Util.RemoteConfig.getGeneralConfig();
  const availableBalance = useSelector(getUserAvailableBalance);
  const userWallets = useSelector(getUserWallets);
  const insufficientBalanceModalRef = React.useRef<InsufficientBalanceModalRef>(null);
  const [showNonUrpayInfo, setShowNonUrpayInfo] = React.useState(false);
  const pendingAmountRef = React.useRef<number | null>(null);

  const params = route.params || {};
  const contact = params.contact;
  const mobile = params.mobile;
  const editMode = params.editMode;
  const fromConfirm = params.fromConfirm;
  const isURPayContact = contact?.isURPay || contact?.isUrpay;

  const proceedWithAmount = React.useCallback(
    async (amount: number) => {

      // 1. Wallet validation and fee calculation for URPay users
      let transferFees = 0;
      let vatRate = 0;
      let vatAmount = 0;
      let totalAmount = amount;
      let validationResponse = null;

      if (isURPayContact && mobile) {
        try {
          validationResponse = await API.API_Calls.Transfers.walletToMobileValidation({
            amt: amount,
            currency: 'SAR',
            paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
            sourceWalletNum: userWallets[0].id,
            targetMobileNum: mobile,
          });

          if (validationResponse.withError) {
            dispatch(SetToast(API.getErrorMessage(validationResponse.errorCode), 'danger'));
            return;
          }

          // Extract fee information from validation response
          const feeItem = validationResponse?.body?.[0];
          if (feeItem) {
            vatAmount = feeItem?.vatAmt?.value ?? 0;
            transferFees = feeItem?.feeAmt?.value ?? 0;
            vatRate = transferFees > 0 ? Number((vatAmount / transferFees).toFixed(4)) : 0;
            totalAmount = amount + transferFees + vatAmount;
          }
        } catch (e: any) {
          dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
          return;
        }
      }

     

      // 3. Navigate based on edit mode and contact
      if (editMode && fromConfirm) {
        // Navigate back to confirm with updated amount and fees
        navigation.navigate(PRV_Routes.TRANSFERS.W2W_TRANSFER.CONFIRM, {
          ...params,
          amount,
          transferFees,
          vatRate,
          vatAmount,
          totalAmount,
        });
      } else if (contact && mobile) {
        // Skip mobile entry, go to purpose
        navigation.navigate(PRV_Routes.TRANSFERS.W2W_TRANSFER.PURPOSE, {
          ...params,
          amount,
        });
      } else {
        // Go to mobile entry
        navigation.navigate(PRV_Routes.TRANSFERS.W2W_TRANSFER.ONE_TIME_TRANSFER, {
          amount,
        });
      }
    },
    [isURPayContact, contact, mobile, userWallets, editMode, fromConfirm, navigation, dispatch, params]
  );

  const handleSubmit = React.useCallback(
    async (amount: number) => {
      if (amount > availableBalance) {
        insufficientBalanceModalRef?.current?.open();
        return;
      }

      if (!isURPayContact && mobile) {
        pendingAmountRef.current = amount;
        setShowNonUrpayInfo(true);
        return;
      }

      await proceedWithAmount(amount);
    },
    [availableBalance, isURPayContact, mobile, proceedWithAmount]
  );

  const handleAddMoney = React.useCallback(() => {
    navigation.navigate(PRV_Routes.TOPUP.TOPUP, {
      screen: PRV_Routes.TOPUP.TOPUP_LANDING,
      params: { backToPage: route.name }
    });
  }, [navigation, route.name]);

  const handleNonUrpayContinue = React.useCallback(async () => {
    setShowNonUrpayInfo(false);
    if (pendingAmountRef.current !== null) {
      await proceedWithAmount(pendingAmountRef.current);
      pendingAmountRef.current = null;
    }
  }, [proceedWithAmount]);

  const handleNonUrpayCancel = React.useCallback(() => {
    setShowNonUrpayInfo(false);
    pendingAmountRef.current = null;
  }, []);

  return {
    handleSubmit,
    suggestedAmounts: amountSuggestions?.topupSuggestions,
    availableBalance,
    handleAddMoney,
    showNonUrpayInfo,
    handleNonUrpayContinue,
    handleNonUrpayCancel,
    insufficientBalanceModalRef,
    isURPayContact,
  };
};

export default useController;
