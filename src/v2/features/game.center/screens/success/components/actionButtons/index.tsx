import React from 'react';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

interface IActionButtonsProps {
  onShare: () => void;
  onDone: () => void;
}

const ActionButtons: React.FC<IActionButtonsProps> = ({onShare, onDone}) => {
  const viewStyle = useStyle(styles);
  return (
    <View style={viewStyle.buttonsContainer}>
      <Button
        type="secondary_default"
        appearance="button_large"
        label={{key: 'General.Share'}}
        onPress={onShare}
        style={viewStyle.buttonHalf}
      />
      <Button
        type="primary_default"
        appearance="button_large"
        label={{key: 'General.Done'}}
        onPress={onDone}
        style={viewStyle.buttonHalf}
      />
    </View>
  );
};

export default React.memo(ActionButtons);
