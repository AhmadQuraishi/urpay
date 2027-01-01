import React from 'react';
import View from 'src/v2/components/atoms/view';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import useController from './controller';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

const MaintenanceToast = () => {
  const {closeMaintenanceMsg, message, isHidden} = useController();
  const viewstyle = useStyle(styles);

  if (isHidden) {
    return null;
  }

  return (
    <View style={viewstyle.containerStyle}>
      <Disclaimer
        message={message}
        type="warning"
        showCloseButton
        onClosePress={closeMaintenanceMsg}
      />
    </View>
  );
};

export default MaintenanceToast;
