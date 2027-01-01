// @flow

import DashboardItemView from 'src/features/dashboard/components/templates/dashboardItem';
import useController from './controller';
import styles from './styles';
import {View} from 'react-native';
import Button from 'src/v2/components/atoms/button';

const CustomizeButton = () => {
  const {navCusomizeScreen} = useController();
  return (
    <DashboardItemView>
      <View style={styles.buttonContainer}>
        <Button
          appearance="button_medium"
          label={{key: 'UrpayDash.Custom.Header'}}
          iconName="pen_outline"
          onPress={navCusomizeScreen}
          type="secondary_default"
        />
      </View>
    </DashboardItemView>
  );
};

export default CustomizeButton;
