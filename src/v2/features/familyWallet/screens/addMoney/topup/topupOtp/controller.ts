import {useNavigation} from '@react-navigation/core';
import {useCallback, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useFamilyMember} from 'src/v2/features/familyWallet/routes/context/familyMemberContext';
import {TOPUP} from 'src/v2/features/familyWallet/routes/context/familyConstants';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import useRefreshFamilyList from 'src/v2/features/familyWallet/hooks/useRefreshFamilyList';
import {dateTimeServerFormat} from 'urpay/utils/dateUtil';

const useController = () => {
  const navigation = useNavigation<any>();
  const {
    data: {topup},
    dispatch,
  } = useFamilyMember();
  const wallet = useSelector(getUserWallets);
  const sourceWalletNumber = wallet[0]?.id;
  const amount = topup?.topupDetails?.topupAmount;

  const handleDispatch = useDispatch();
  const {refreshFamilyList} = useRefreshFamilyList();
  const [isLoading, setIsLoading] = useState(false);

  const otpData = useMemo(() => ({
    purpose: Util.Constants.OTP_GENERATION_PURPOSE.PARENT_DIRECT_TOPUP,
    sourceWalletNumber: sourceWalletNumber,
    AMOUNT: `${amount}`,
    DATE_TIME: dateTimeServerFormat(new Date()),
  }), [sourceWalletNumber, amount]);

  const onCompleteOTP = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await API.API_Calls.Family.familyTopupExecute({
        value: amount ?? 0,
        currency: 'SAR',
        familyHeadWalletNumber: sourceWalletNumber,
        familyMemberWalletNumber:
          topup?.userDetails?.wallets[0].walletNumber || '',
      } as any);
      if (response.withError === true) {
        return handleDispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }

      dispatch({
        type: TOPUP,
        payload: {
          topupDetails: {
            referenceNumber: response?.transactionReferenceId,
          },
        },
      });

      await refreshFamilyList();
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.TOPUP_SUCCESS);
    } catch (e: any) {
      handleDispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [
    amount,
    sourceWalletNumber,
    topup?.userDetails?.wallets,
    refreshFamilyList,
    navigation,
    handleDispatch,
    dispatch,
  ]);

  return {otpData, onCompleteOTP, isLoading};
};

export default useController;
