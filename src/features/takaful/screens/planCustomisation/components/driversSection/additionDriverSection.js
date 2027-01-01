import {useTranslation} from 'react-i18next';
import {TouchableOpacity} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/core';

import CircleButton from 'src/components/CircleButton';
import Text from 'src/components/TextV2/TextV2';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import styles from './style';

const AdditionDriverSection = (props) => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const route = useRoute();

  const onPressAddingDriver = () => {
    navigation.navigate(PrivateRoutes.TAKAFUL.ADDING_DRIVER_DETAILS, {
      ...route.params,
      vehicleId: route.params.selectedCoverage.vehicleInfo.vehicleId,
      insuranceRequestId: route.params.selectedCoverage.insuranceRequestId,
      selectedAmount: props?.selectedAmount,
      activeRepairType: props?.activeRepairType,
    });
  };
  return (
    <TouchableOpacity
      style={style.AdditionDriverContainer}
      onPress={onPressAddingDriver}>
      <CircleButton
        size={32}
        iconViewStyles={{backgroundColor: AppStylesV2.header_icon_background}}
        icon="AddPlus"
        iconSize={16}
        iconFill={AppStylesV2.content_accent}
        action={onPressAddingDriver}
      />
      <Text color={AppStylesV2.content_action} size={14}>
        {t('AddDrivers.Button')}
      </Text>
    </TouchableOpacity>
  );
};
export default AdditionDriverSection;
