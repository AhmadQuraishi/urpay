import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { SetIsTabsShowing } from "src/redux/redux.actions";
import { PrivateRoutes } from "src/routes/RoutesList";
import { t } from "i18next";
import useMokafaaData from "src/v2/hooks/useMokafaaData";
import { Util } from "urpay/utils/index";
import { useTopupContext } from "src/v2/features/topUp/context/topupContext";

const useController = () => {
  const [error, setError] = useState<string | undefined>();
  const {amount, points, setAmount, setPoints} = useTopupContext();
  const [inputMode, setInputMode] = useState<'POINTS' | 'AMOUNT'>('POINTS');

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const {
    mokafaaData,
    isLoading: isFetchingBalance,
    conversionRate,
    balance,
    minAmount,
    maxAmount,
  } = useMokafaaData(true, true);

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  // Set initial points to balance when mokafaaData is loaded
  useEffect(() => {
    if (balance > 0 && points === 0) {
      setPoints(balance);
      setAmount(balance / conversionRate);  
    }
  }, [balance, conversionRate]);

  const onPointsChange = useCallback((newPoints: string) => {
    if (error) {
      setError(undefined);
    }
    setPoints(Number(newPoints));
  }, [error,setPoints]);

  const onAmountChange = useCallback((newAmount: string) => {
    if (error) {
      setError(undefined);
    }
    setAmount(Number(newAmount));
  }, [error,setAmount]);

  const onInputModeChange = useCallback((mode: 'POINTS' | 'AMOUNT') => {
    setInputMode(mode);
  }, []);

  const handleSuggestedAmountSelect = useCallback((value: string | number) => {
    if (inputMode === 'POINTS') {
      onPointsChange(String(value));
    } else {
      onAmountChange(String(value));
    }
  }, [inputMode, onPointsChange, onAmountChange]);

  const validateAndNavigate = useCallback(() => {
    if (Number(points) > Number(balance) || Number(points) < 200 ) {
      setError(t('AddMoney.TopUp3.ErrorHint'));
    } else {
      (navigation as any).navigate(PrivateRoutes.TOPUP.LOYALTY.CONFIRMATION, {
        amount,
        points,
      });
    }
  }, [amount, points, balance, navigation]);

  const suggestedAmounts = useMemo(() => {
    return  Util.RemoteConfig.getTopUpAmountSuggestions()?.topupSuggestions;
  }, []);

  return {
    amount,
    points,
    error,
    isFetchingBalance,
    mokafaaData,
    minAmount,
    suggestedAmounts,
    inputMode,
    conversionRate,
    balance,
    onPointsChange,
    onAmountChange,
    onInputModeChange,
    handleSuggestedAmountSelect,
    validateAndNavigate,
    maxAmount,
    setPoints,
    setAmount,
  };
};

export default useController;
