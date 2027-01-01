import API from "src/api";
import { Util } from "urpay/utils/index";
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "urpay/redux/redux.actions";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useNavigation } from "@react-navigation/native";
import { getMobile, getUserMobile, getUserWallets } from "urpay/redux/redux.selectors";
import { useEffect, useState } from "react";
import { useTopupContext } from "../../../../context/topupContext";

const useController = (otpData: any) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const [loader, setLoader] = useState(false);
  const { amount } = useTopupContext();
  const userMobile = useSelector(getUserMobile);
  const loginMobile = useSelector(getMobile);

  const mobileNumber = userMobile || loginMobile || otpData.mobile;
  const lastFourDigit = mobileNumber.substr(mobileNumber.length - 4);


  const handleOnCompleteOtp = async (otp: string): Promise<boolean> => {
    API.setHeaderData({
      xVerificationToken: otpData?.xVerificationToken,
    });
    try {
      setLoader(true);
      const response = await API.API_Calls.TopUp.loyaltyPointTopupConfirm({
        walletNum: userWallets[0].id,
        amount: amount,
        currency: Util.Constants.CURRENCIES_LIST.SAR,
        otpToken: otpData?.otpToken,
        otpValue: otp,
        txnRefNumb: otpData?.ref,
      } as any);
      if (response.withError === true) {
        throw response;
      } else {
        await Util.SharedProcess.GetMokafaaData({ invalidateCache: true });
        (navigation as any).navigate(PrivateRoutes.TOPUP.TOPUP_SUCCESS, {
          amount,
        });
        return true;
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      return false;
    } finally {
      setLoader(false);
    }
  };

  return {
    handleOnCompleteOtp,
    loading: loader,
    lastFourDigit,
  };
};

export default useController;