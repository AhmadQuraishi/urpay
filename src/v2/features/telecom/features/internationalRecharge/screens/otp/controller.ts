import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useInternationalRechargeContext} from '../../context';
import {INTERNATIONAL_SUFFIX} from '../../../../util/constants';
import {Util} from 'src/util';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userWallets = useSelector(getUserWallets);
  const context = useInternationalRechargeContext();

  const {country, mobileNumber, provider, product, executeData} = context;

  const [executing, setExecuting] = useState(false);

  // Full mobile number with country prefix
  const fullMobileNumber = (() => {
    if (!country || !mobileNumber) return '';
    if(mobileNumber.startsWith('+')) {
      return mobileNumber;
    }
    return `+${country.prefix}${mobileNumber}`;
  })();

  // Total amount for OTP display
  const totalAmount = executeData?.debitAmount?.value || product?.productValue || 0;

  const handleExecute = useCallback(async () => {
    if (!provider || !product || !country) {
      return;
    }

    setExecuting(true);
    try {
      const walletNumber = userWallets?.[0]?.id;
     
      // walletNumber: string,
      // countryCode: string,
      // providerName: string,
      // productName: string,
      // productCode: string,
      // productValue: {
      //   currency: string,
      //   value: number,
      // },
      // targetMobileNumber: string,

      const response = await API.API_Calls.HoiV2.walletToHoiTransferExecute({
        walletNumber: walletNumber,
        countryCode: country.countryCode,
        providerName: provider.providerName,
        productName: product.productName,
        productCode: product.productCode,
        productValue: {
          currency: executeData?.debitAmount?.currency ,
          value: executeData?.debitAmount?.value || product.productValue,
        },
        targetMobileNumber: fullMobileNumber,
        providerCode: provider.providerCode,
      } as any);

      if (response.withError === true) {
        throw response;
      }

      // Navigate to success
      (navigation as any).navigate(PrivateRoutes.TELECOM.LOCAL.SUCCESS, {
        screenNameSuffix: INTERNATIONAL_SUFFIX,
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      (navigation as any).goBack();
    } finally {
      setExecuting(false);
    }
  }, [
    provider,
    product,
    country,
    fullMobileNumber,
    executeData,
    userWallets,
    navigation,
    dispatch,
  ]);

  return {
    executing,
    totalAmount,
    handleExecute,
    otpPurpose: Util.Constants.OTP_GENERATION_PURPOSE.HOI_PAY,
  };
};

export default useController;

