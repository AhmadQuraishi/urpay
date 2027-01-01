import {useNavigation, useRoute} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useMoneyRequestContext} from '../../context';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const isFamilyFlow = useMemo(
    () => route?.params?.flowType === 'family',
    [route?.params?.flowType]
  );
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);
  const {requestAmount, setRequestAmount, isEditing, selectedContacts} =
    useMoneyRequestContext();

  const amountSuggestions = Util.RemoteConfig.getGeneralConfig();

  const handleFamilySubmit = useCallback(
    async (amount: any) => {
      try {
        const response = await API.API_Calls.MoneyRequest.moneyRequestValidate({
          amount: Number(amount),
          requesterMobileNumber: userMobile,
          requesterWalletNumber: userWallets?.[0]?.id,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MONEY_REQUEST,
        });

        if (response?.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        navigation.navigate(PRV_Routes.MONEY_REQUEST.CONFIRMATION, {
          flowType: 'family',
        });
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      }
    },
    [userMobile, userWallets, navigation, dispatch]
  );

  const handleSubmit = useCallback(
    (amount: any) => {
      // Validate amount
      if (!amount || Number(amount) <= 0) {
        return;
      }

      // Save amount to context as string
      setRequestAmount(amount.toString());

      // Update the selected contact with the amount
      const contactKeys = Object.keys(selectedContacts);
      if (contactKeys.length === 1) {
        const contact = selectedContacts[contactKeys[0]];
        if (contact) {
          contact.amount = amount.toString();
        }
      }

      // Determine flow based on route params
      const flowType = route?.params?.flowType;

      // QR Code flow: go directly to QR Code screen
      if (flowType === 'qr') {
        navigation.navigate(PRV_Routes.MONEY_REQUEST.QR_CODE);
        return;
      }

      // Family flow: validate and go directly to confirmation
      if (flowType === 'family') {
        handleFamilySubmit(amount);
        return;
      }

      // Default flow:
      // If editing, go back to confirmation
      if (isEditing) {
        navigation.navigate(PRV_Routes.MONEY_REQUEST.CONFIRMATION);
      } else {
        navigation.navigate(PRV_Routes.MONEY_REQUEST.NOTES);
      }
    },
    [
      navigation,
      setRequestAmount,
      isEditing,
      selectedContacts,
      route,
      handleFamilySubmit,
    ]
  );

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {
        key: isFamilyFlow
          ? 'kidDashboard.requestMoney.enterAmount'
          : 'neopMoneyReq.Amount.Header',
      },
      subTitleLabel: {
        key: isFamilyFlow
          ? 'kidDashboard.requestMoney.enterAmountDesc'
          : 'neopMoneyReq.Amount.Description',
      },
      closeIndicator: 'POP',
    }),
    [isFamilyFlow]
  );

  return {
    handleSubmit,
    headerProps,
    initialAmount: requestAmount,
    suggestedAmounts: amountSuggestions?.topupSuggestions,
  };
};

export default useController;
