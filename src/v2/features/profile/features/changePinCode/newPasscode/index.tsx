import React from "react";
import ScreenWithVerificationCode from "src/v2/components/templates/screens/screenWithVerificationCode";
import useController from "./controller";
const NewPasscodeScreen: React.FC = () => {

  const { isLoading, onSubmit } = useController();
  return (
    <ScreenWithVerificationCode
      loading={isLoading}
      headerProps={{
        headerLabel: { key: 'NewPINCode.Title' },
        subTitleLabel: { key: 'NewPINCode.Des' },
        closeIndicator: 'POP'
      }}
      secureText={true}
      onSubmit={onSubmit}
    />
  )
}

export default React.memo(NewPasscodeScreen);