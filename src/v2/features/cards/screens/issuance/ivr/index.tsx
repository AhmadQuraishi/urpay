import ScreenWithIvr from 'src/v2/components/templates/screens/screenWithIvr';
import useCardIssuanceIVRController from './controller';

const CardIssuanceIVR: React.FC = () => {
  const { onSuccess, requestId, popScreen, onFailed, userMobile } =
    useCardIssuanceIVRController();

  return (
    <ScreenWithIvr
      requestId={requestId || ''}
      onSuccess={onSuccess}
      popScreen={popScreen}
      onFailed={onFailed}
      subTitle={{
        label: {
          key: 'IVR.Registered.Description',
          interpolationMap: { MobileNumber: userMobile?.substring?.(9) },
        },
        textSize: 'S',
        align: 'center',
      }}
    />
  );
};

export default CardIssuanceIVR;
