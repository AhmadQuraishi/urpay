import ScreenWithOTP from "src/v2/components/templates/screens/screenWithOTP";
import { Util } from "urpay/utils/index";
import React from "react";
import useController from "./controller";

const CahngePasscodeOtpScreen: React.FC = () => {
  const { isLoading, onSubmit } = useController();
  return (
    <ScreenWithOTP
      onCompleteOTP={onSubmit}
      loading={isLoading}
      data={{ purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_UPDATE_PASSWORD }}
    />
  )
}

export default React.memo(CahngePasscodeOtpScreen);