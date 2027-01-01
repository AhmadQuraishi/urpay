// @flow

import getTestId from 'urpay/utils/getTestId';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useNavigation} from '@react-navigation/native';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {JoodEnterAmount} from './joodEnterAmount';
import {JoodConfirmation} from './joodConfirmation';
import {JoodSuccess} from './joodSuccess';
import JoodOtp from './joodOTP';
import {Util} from 'urpay/utils';

export const JoodEskan = (props): React.Node => {
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [amount, setAmount] = React.useState(null);
  const [feeData, setFeeData] = React.useState(null);
  const [charity, setCharity] = React.useState(props.route.params.charity);
  const [dateTime, setDateTime] = React.useState('');
  const dispatch = useDispatch();
  const otpRef = React.useRef<string>('');

  React.useEffect(() => {
    setActiveStep(0);
    dispatch(SetIsTabsShowing(false));
  }, []);

  const onBack = () => {
    if (activeStep === 3) {
      setActiveStep(activeStep - 2);
    } else if (activeStep === 4) {
      setActiveStep(activeStep - 2);
    } else if (activeStep === null || activeStep === 0) {
      navigation.goBack();
    } else {
      setActiveStep(activeStep - 1);
    }
  };

  const top = (step) => {
    setActiveStep(step);
  };
  // React.useImperativeHandle(ref, () => ({
  //   close: close,
  //   open: open,
  // }));
  const actionButton = async () => {};

  const closeModel = (step) => {
    navigation.goBack();
    setActiveStep(0);
  };

  const setOtpRef = (otp) => {
    otpRef.current = otp;
  };

  return (
    <View
      {...getTestId('View.6d5e9dae-f85f-41ed-92d9-31137f9ba4c2')}
      style={{
        flex: 1,
        width: 500,
        height: Util.Functions.GetDeviceDimensions().height,
      }}>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.1908686e-3f50-4c4d-90a1-696b6bf6a2a2')}
        activeStep={activeStep}
        states={{
          amount: amount,
          setAmount: setAmount,
          feeData: feeData,
          setFeeData: setFeeData,
          activeStep: activeStep,
          setActiveStep: setActiveStep,
          onBack: onBack,
          donationType: charity.donationTypesList[0]?.donationType,
          charityId: charity?.charityId,
          suggestedDonation: charity?.donationTypesList[0]?.suggestedDonation,
          title:
            i18n.language === 'ar'
              ? charity?.charityNameAr
              : charity?.charityNameEn,
          max: charity?.donationTypesList[0]?.maxDonation ?? 5000,
          min: charity?.donationTypesList[0]?.minDonation,
          dateTime: dateTime,
          setDateTime: setDateTime,
          otpRef: otpRef,
          setOtpRef: setOtpRef,
        }}>
        <JoodEnterAmount
          {...getTestId('JoodEnterAmount.989653e7-fa0e-46e9-ac5e-f035b9084b43')}
        />
        <JoodConfirmation
          {...getTestId(
            'JoodConfirmation.79c93b16-484e-4378-9204-159ffa42b4cf'
          )}
        />
        <JoodOtp
          {...getTestId('JoodOtp.d1eda5a6-1023-41ab-86b6-bf63ab41c87e')}
        />
        <JoodSuccess
          {...getTestId('JoodSuccess.a8ef772c-88e7-4f4c-8f85-a654e3ee8fe3')}
        />
      </MultiStepFlow>
    </View>
  );
};
export default JoodEskan;
