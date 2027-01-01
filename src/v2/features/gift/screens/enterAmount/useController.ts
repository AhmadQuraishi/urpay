import {useNavigation} from '@react-navigation/native';
import {useCallback, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {getUserCurrentBalance} from 'urpay/redux/redux.selectors';
import {useGiftContext} from '../../context';
import {Util} from 'urpay/utils/index';

const useController = () => {
  const navigation = useNavigation<any>();
  const {giftAmount, setGiftAmount, isEditing} = useGiftContext();
  const currentBalance = useSelector(getUserCurrentBalance);
  const [isLoading, setIsLoading] = useState(false);
  const insufficientBalanceModalRef = useRef<any>(null);

  const amountSuggestions = Util.RemoteConfig.getGeneralConfig();

  const handleSubmit = useCallback(
    (amount: any) => {
      // Check balance first - if insufficient, show modal and return
      if (currentBalance <= amount) {
        insufficientBalanceModalRef.current?.open?.('top');
        return;
      }

      setIsLoading(true);
      // Save amount to context as string
      setGiftAmount(amount.toString());

      // If editing, go back to confirmation
      if (isEditing) {
        navigation.navigate(PRV_Routes.GIFT.CONFIRMATION);
      } else {
        // Navigate to category screen (validation will happen in message screen)
        navigation.navigate(PRV_Routes.GIFT.GIFT_CATEGORY);
      }
      setIsLoading(false);
    },
    [navigation, setGiftAmount, isEditing, currentBalance]
  );

  return {
    handleSubmit,
    initialAmount: giftAmount,
    isLoading,
    insufficientBalanceModalRef,
    suggestedAmounts: amountSuggestions?.topupSuggestions,
  };
};

export default useController;
