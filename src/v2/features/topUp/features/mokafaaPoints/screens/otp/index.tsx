import { RouteProp } from "@react-navigation/core";
import ScreenWithOTP from "src/v2/components/templates/screens/screenWithOTP";
import useController from "./controller";
import ScreenWithVerificationCode from "src/v2/components/templates/screens/screenWithVerificationCode";
import { useMemo } from "react";
import { IScreenHeaderProps } from "src/v2/components/molecules/screenHeader";
import { IReSendCodeReviewProps } from "src/v2/components/molecules/resendCodeReview";
import { t } from "i18next";

export interface IMokafaaPointsOTPProps {
    route: RouteProp<
    {
      params: {
        otpData: any;
        resendOTP: () => void;
      };
    },
    'params'
  >;
}

const MokafaaPointsOTP : React.FC<IMokafaaPointsOTPProps> = ({route}) => {
    const {otpData, resendOTP} = route.params;
    const {lastFourDigit, handleOnCompleteOtp, loading} = useController(otpData);
    const headerProps: IScreenHeaderProps = useMemo(
      () => ({
        closeIndicator: 'POP',
        headerLabel: {key: 'VerificationCode.Title'},
        subTitleLabel:
          t('VerificationCode.Description1') + ` 05XXXX${lastFourDigit}`,
      }),
      [lastFourDigit, t]
    );
    const resendCodeProps: IReSendCodeReviewProps = useMemo(
      () => ({
        timer: 120,
        buttonLabel: {key: 'VerificationCode.Link'},
        label: {key: 'VerificationCode.Hint2'},
        onPress: resendOTP,
      }),
      [resendOTP]
    );
    
    return (
      <ScreenWithVerificationCode
        numberOfFields={4}
        onSubmit={handleOnCompleteOtp}
        sms={true}
        secureText={false}
        resendCodeProps={resendCodeProps}
        headerProps={headerProps}
        loading={loading}
      />
    );
};

export default MokafaaPointsOTP;