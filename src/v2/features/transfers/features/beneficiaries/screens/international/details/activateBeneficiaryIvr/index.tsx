import React, {useMemo} from 'react';
import ScreenWithIVR from 'src/v2/components/templates/screens/screenWithIvr';
import {ISubTitleProps} from 'src/v2/components/atoms/subTitle';
import {Align, TextSize} from 'src/v2/components/atoms/text';
import useController from './useController';

const ActivateBeneficiaryIvrScreen: React.FC = () => {
  const {
    popScreen,
    onSuccess,
    onFailed,
    onExpired,
    resendCodeProps,
    bulkId,
    requestId,
  } = useController();

  const subTitle: ISubTitleProps = useMemo(
    () => ({
      label: {key: 'neopInterna.Call.Description'},
      textSize: 'M' as TextSize,
      align: 'center' as Align,
    }),
    [],
  );

  return (
    <ScreenWithIVR
      key={requestId}
      subTitle={subTitle}
      onSuccess={onSuccess}
      bulkId={bulkId}
      requestId={requestId}
      popScreen={popScreen}
      onFailed={onFailed}
      onExpired={onExpired}
      resendCodeProps={resendCodeProps}
    />
  );
};

export default React.memo(ActivateBeneficiaryIvrScreen);
