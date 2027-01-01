import { ICellViewProps } from "src/v2/components/molecules/cellView";
import { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { useTheme } from "src/Theme/useTheme";
import { useTopupContext } from "src/v2/features/topUp/context/topupContext";
import API from "src/api";
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions/setToast";
import { t } from "i18next";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { getUserWallets } from "urpay/redux/redux.selectors";
import { BUTTON_APPEARANCE } from "src/v2/components/atoms/button/constants";

const useLowBalanceAlertSettingsController = () => {
  const { lowBalanceLimit, setLowBalanceLimit, lowBalanceAlertData, setLowBalanceAlertData } = useTopupContext();
  const { AppStylesV2 } = useTheme();
  const [isEnabled, setIsEnabled] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  // Use refs to always have the latest values
  const lowBalanceLimitRef = useRef(lowBalanceLimit);

  useEffect(() => {
    lowBalanceLimitRef.current = lowBalanceLimit;
  }, [lowBalanceLimit]);

  const getLowBalanceAlertData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.TopUp.GetTopupReminderNotification({
        walletNumber: userWallets[0]?.id,
      });
      if (response?.withError) {
        throw response;
      }
      setLowBalanceAlertData(response.body);
      setIsEnabled(response.body?.isNotificationEnabled || false);
      if (response.body?.userMinBalance) {
        setLowBalanceLimit(response.body.userMinBalance);
      }
    } catch (error: any) {
      console.error('getLowBalanceAlertDataError --->', error);
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [userWallets, setLowBalanceAlertData, setLowBalanceLimit, dispatch]);

  useFocusEffect(
    useCallback(() => {
      getLowBalanceAlertData();
    }, [getLowBalanceAlertData])
  );

  const amountDetails: ICellViewProps[] = useMemo(() => {
    return [
      {
        id: '1',
        title: { key: 'neoC&P.ConfDD.Label1' },
        amount: lowBalanceLimit || lowBalanceAlertData?.userMinBalance || '0',
        currency: 'SAR',
        amountColor: AppStylesV2.primary,
        button:{iconName: 'OutlinedEditPen', onPress: () =>onEditBalanceLimit('1',undefined), type: 'icon_button',appearance: BUTTON_APPEARANCE.SMALL},

      },
    ]
  }, [lowBalanceLimit, lowBalanceAlertData, AppStylesV2.primary]);

  const onToggleLowBalanceAlert = useCallback(async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.TopUp.UpdateTopupReminder({
        walletNumber: userWallets[0]?.id,
        isNotificationEnabled: !isEnabled,
        userMinimumBalance: Number(lowBalanceLimit || lowBalanceAlertData?.userMinBalance || 0),
      });
      if (response.withError) {
        throw response;
      }
      setIsEnabled(!isEnabled);
      dispatch(
        SetToast(
          isEnabled
            ? t('Topup.DisableNotif.SuccessMsg')
            : t('Topup.EnableNotif.SuccessMsg'),
          'success'
        )
      );
    } catch (e: any) {
      console.error({ onToggleLowBalanceAlertError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [lowBalanceLimit, lowBalanceAlertData, dispatch, isEnabled, userWallets]);
  



  const onEditBalanceLimit = useCallback((id: any, item: any) => {
    setLowBalanceLimit(lowBalanceLimit || lowBalanceAlertData?.userMinBalance || 0);
    (navigation as any).navigate(PrivateRoutes.TOPUP.LOW_BALANCE_ALERT.BALANCE_LIMIT as never);
  }, [navigation, lowBalanceLimit, lowBalanceAlertData, setLowBalanceLimit]);

  return {
    isEnabled,
    onToggleLowBalanceAlert,
    amountDetails,
    onEditBalanceLimit,
    submitting,
    loading,
  };
};

export default useLowBalanceAlertSettingsController;

