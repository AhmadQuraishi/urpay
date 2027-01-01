//@flow
import * as React from 'react';
import {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import API from 'src/api';
import OTPHandler from 'src/features/sadad/components/OTPHandler';
import {SetToast} from 'src/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {Util} from 'src/util';
import getTestId from 'src/util/getTestId';
import { resetVehicleImages } from '../../utils';

type Params = {};

const TakafulOTP = (props: any): React.Node => {
  const [executing, setExecuting] = useState(false);

  const dispatch = useDispatch();

  const userWallets = useSelector(getUserWallets);

  const walletNumber = userWallets[0].id;

  const {route, navigation} = props;
  const {policyData, totalAmount} = route.params || {};

  const onExecute = React.useCallback(async () => {
    setExecuting(true);
    try {
      const response = await API.API_Calls.Takaful.takafulPolicyExecute({
        walletNumber: walletNumber,
        insuranceRequestId: policyData?.insuranceRequestId,
        policyId: policyData?.policyDetails?.policyId,
        policyRequestReferenceNumber: policyData?.PolicyRequestReferenceNumber,
        requestReferenceNumber: policyData?.RequestReferenceNumber,
      });

      if (response.withError === true) {
        throw response;
      } else {
        resetVehicleImages()
        navigation.navigate(PrivateRoutes.TAKAFUL.SUCCESS, {
          totalAmount: totalAmount,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      navigation.goBack();
    } finally {
      setExecuting(false);
    }
  }, [
    walletNumber,
    policyData,
    totalAmount,
    navigation,
    dispatch,
    setExecuting,
  ]);

  return (
    <OTPHandler
      {...getTestId('OTPHandler.60015ad1-59f1-4c41-b353-186d6831e014')}
      onExecute={onExecute}
      executing={executing}
      totalAmount={totalAmount}
      purpose={Util.Constants.OTP_GENERATION_PURPOSE.TAKAFUL}
      withHeaderRightIcon={false}
    />
  );
};

export default TakafulOTP;
