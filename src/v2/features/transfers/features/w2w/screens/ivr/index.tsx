import React from 'react';
import ScreenWithIVR from 'src/v2/components/templates/screens/screenWithIvr';
import {useController} from './useController';

const W2WIVRScreen: React.FC = () => {
  const {
    requestId,
    onSuccess,
    onFailed,
    popScreen,
    amount,
    formattedMobile,
  } = useController();

  const getSubTitle = () => {
    
    return {
      label: {key: 'IVR.Transfer.Description'.replace('{mobile}', formattedMobile || '')},
      textSize: 'M' as const,
      align: 'center' as const,
    };
  };

  return (
    <ScreenWithIVR
      requestId={requestId || ''}
      onSuccess={onSuccess}
      popScreen={popScreen}
      onFailed={onFailed}
      subTitle={getSubTitle()}
    
    />
  );
};

export default React.memo(W2WIVRScreen);
