import React from 'react';
import ScreenWithIVR from 'src/v2/components/templates/screens/screenWithIvr';
import useController from './controller';

const GiftIVRScreen: React.FC = () => {
  const {requestId, onSuccess, onFailed, popScreen} = useController();

  return (
    <ScreenWithIVR
      requestId={requestId}
      onSuccess={onSuccess}
      onFailed={onFailed}
      popScreen={popScreen}
      subTitle={{
        label: {key: 'IVR.Transfer.Description'},
        textSize: 'M',
        align: 'center',
      }}
    />
  );
};

export default React.memo(GiftIVRScreen);
