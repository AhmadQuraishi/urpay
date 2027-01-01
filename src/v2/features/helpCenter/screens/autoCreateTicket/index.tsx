import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import Lottie from 'src/v2/components/atoms/media/lottie';

const AutoCreateTicketScreen: React.FC = () => {
  useController();
  const viewStyles = useStyle(styles);

  return (
    <Screen headerProps={{ closeIndicator: 'POP' }}>
      <View style={viewStyles.container}>
        <Lottie name="UrpayLoading" style={viewStyles.loader} />
      </View>
    </Screen>
  );
};

export default React.memo(AutoCreateTicketScreen);
