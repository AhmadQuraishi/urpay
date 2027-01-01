import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { getUserWallets } from 'urpay/redux/redux.selectors/UserDetails/userWallets.selector';
import { SetToast } from 'urpay/redux/redux.actions/setToast';
import API from 'src/api';
import { Util } from 'urpay/utils/index';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { executePurchase, executeAddOns } from '../../api';
import { ESimPackageType } from '../../types';

type ESimOTPParams = {
  packageDetails: ESimPackageType;
  totalAmount: number;
  // Add-ons/Recharge params
  isRecharge?: boolean;
  orderId?: string;
  transactionReferenceId?: string;
};

export const useESimOTPController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{ params: ESimOTPParams }, 'params'>>();
  const userWallets = useSelector(getUserWallets);
  const walletNumber = userWallets[0]?.id;

  const { packageDetails, totalAmount, isRecharge, orderId, transactionReferenceId } = route.params || {};
  const { packageCode, packageName, packageCategory, countryCode, regionCode } = packageDetails || {};

  // OTP purpose - different for add-ons vs regular purchase
  const purpose = isRecharge
    ? Util.Constants.OTP_GENERATION_PURPOSE.ESIM_ADDONS
    : Util.Constants.OTP_GENERATION_PURPOSE.ESIM;

  // Execute E-Sim purchase on OTP success
  const onSubmit = useCallback(
    async (isSuccess: boolean) => {
      if (!isSuccess) {
        return;
      }

      try {
        let response;

        // Use appropriate execute API based on mode
        if (isRecharge && orderId) {
          response = await executeAddOns({
            amount: {
              currency: 'SAR',
              value: totalAmount,
            },
            addOnPackageCode: packageCode,
            addOnPackageName: packageName,
            walletNumber: walletNumber,
            eSIMOrderId: orderId,
            eSIMOrderReference: transactionReferenceId,
          });
        } else {
          const params = { packageCategory } as {
            packageCategory?: string;
            countryCode?: string;
            regionCode?: string;
          };

          if (packageCategory === 'country') {
            params.countryCode = countryCode?.[0];
          } else {
            params.regionCode = regionCode;
          }

          response = await executePurchase({
            amount: {
              currency: 'SAR',
              value: totalAmount,
            },
            packageCode: packageCode,
            packageName: packageName,
            walletNumber: walletNumber,
            ...params,
          });
        }

        if (response.withError === true) {
          throw response;
        }

        // Navigate to success screen
        navigation.navigate(PrivateRoutes.ESIM2.SUCCESS, {
          transactionReferenceId: response.body?.transactionReferenceNumber
        });
      } catch (e: any) {
        const errorMessage = API.getErrorMessage(e.errorCode, e);
        dispatch(SetToast(errorMessage, 'danger'));
        navigation.goBack();
      }
    },
    [totalAmount, packageCode, packageName, walletNumber, navigation, dispatch, isRecharge, orderId, transactionReferenceId, packageCategory, countryCode, regionCode]
  );

  return {
    onSubmit,
    purpose,
  };
};

export default useESimOTPController;
