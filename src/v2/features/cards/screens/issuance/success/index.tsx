import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import useCardIssuanceSuccessController from './controller';

const CardIssuanceSuccess: React.FC = () => {
  const {onDonePress, onPressViewCard, isPhysical} =
    useCardIssuanceSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'SuccessMsg.Title' }}
      messageLabel={
        isPhysical
          ? { key: 'neoC&P.CDig.SuccessMsg1' }
          : { key: 'neoC&P.CDig.SuccessMsg' }
      }
      primaryButton={{ label: { key: 'General.Done' }, onCustomPress: onDonePress }}
      secondaryButton={{
        label: { key: 'ViewCard.Button' },
        onPress: onPressViewCard,
      }}
    />
  );
};

export default CardIssuanceSuccess;
