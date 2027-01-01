import React, {useEffect} from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';

interface ISuccessViewProps {
  /** Translation key for the renewal message (differs for kid vs adult). */
  message: string;
  /** Fires once on mount — refreshes the consumer details behind the scenes. */
  onMount: () => void | Promise<void>;
}

const SuccessView: React.FC<ISuccessViewProps> = ({message, onMount}) => {
  useEffect(() => {
    onMount();
  }, []);

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: message}}
      primaryButton={{label: {key: 'General.Done'}}}
    />
  );
};

export default React.memo(SuccessView);
