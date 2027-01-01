import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useRoute} from '@react-navigation/core';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import languageUtil from 'urpay/utils/languageUtil';

import {PageSpace} from 'src/components';
import {Avatar} from 'src/components/Avatar';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';

import styles from './style';

const DriverComponent = (props) => {
  const {i18n} = useTranslation();
  const {
    driverInfo,
    setDriverList,
    selectedAmount,
    activeRepairType,
    isLoading,
  } = props || {};
  const {
    fullNameAr,
    fullNameEn,
    dateOfBirthGregorian,
    vehicleId,
    poiNumber,
    insuranceRequestId,
  } = driverInfo || {};

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const dispatch = useDispatch();
  const route = useRoute();

  const onDeleteDriver = async (values) => {
    try {
      const response = await API.API_Calls.Takaful.deleteDriver({
        insuranceRequestId: route.params.selectedCoverage.insuranceRequestId,
        poiNumber: poiNumber,
        vehicleId: route.params.selectedCoverage.vehicleInfo.vehicleId,
      });
      if (response.withError === true) {
        throw response;
      } else {
        const drivers = await props.getDrivers(
          activeRepairType,
          props?.selectedAmount?.deductibleAmount || 2000
        );
        setDriverList(drivers);
      }
    } catch (e) {
      console.log('error:', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  return (
    <View style={style.driverCompContainer}>
      <View style={style.driverIcon}>
        <Avatar
          hitSlop={5}
          type={'icon'}
          name={'DeleteMinus'}
          size={34}
          onPress={onDeleteDriver}
          bgColor={AppStylesV2.header_icon_background}
          disabled={isLoading}
        />
        <Avatar
          name={i18n.language=='ar'? fullNameAr:fullNameEn}
          bgColor={Util.Functions.GetNameBgColor(i18n.language=='ar'? fullNameAr:fullNameEn)}
          type={'text'}
          size={42}
          withBorder={true}
        />
      </View>

      <View>
        <Text size={16} color={AppStylesV2.solid_color_9} numberOfLines={2} style={{flexWrap: 'wrap',width: 200 }} >
          {languageUtil.GetVariableTranslation({
            en: fullNameEn,
            ar: fullNameAr,
          })}
        </Text>
        <PageSpace size={4} />
        <Text size={12} color={AppStylesV2.content_paragraph}>
          {Util.Functions.DateTimeFormat(
            dateOfBirthGregorian,
            false,
            false,
            i18n.language,
            true
          )}
        </Text>
      </View>
    </View>
  );
};

export default DriverComponent;
