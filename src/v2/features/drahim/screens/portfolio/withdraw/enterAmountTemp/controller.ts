import { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

// TEMP: static placeholder portfolio/balance — no real selected-account
// data is wired yet, screen-only build per explicit request.
const MOCK_PORTFOLIO_NAME = 'Conservative';
const MOCK_AVAILABLE_BALANCE = 9175.99;

export type WithdrawalType = 'PARTIAL' | 'FULL';

const useWithdrawAmountController = () => {
  const navigation = useNavigation<any>();
  const [withdrawalType, setWithdrawalType] = useState<WithdrawalType>('PARTIAL');
  const [amount, setAmount] = useState('');

  const onWithdrawalTypeChange = useCallback((type: WithdrawalType) => {
    setWithdrawalType(type);
    setAmount(type === 'FULL' ? String(MOCK_AVAILABLE_BALANCE) : '');
  }, []);

  const onAmountChange = useCallback((value: string) => {
    setAmount(value);
  }, []);

  const onNext = useCallback(() => {
    navigation.navigate(PrivateRoutes.DRAHIM.WITHDRAW_CONFIRMATION, { amount });
  }, [navigation, amount]);

  return {
    portfolioName: MOCK_PORTFOLIO_NAME,
    availableBalance: MOCK_AVAILABLE_BALANCE,
    withdrawalType,
    amount,
    onWithdrawalTypeChange,
    onAmountChange,
    onNext,
  };
};

export default useWithdrawAmountController;
