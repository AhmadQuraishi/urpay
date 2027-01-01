// @flow
import {useCallback, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';

import {SetToast} from 'urpay/redux/redux.actions';

import API from 'src/api';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import CustomsCardForm from './components/customsCardForm';
import RegistrationCardForm from './components/registrationCardForm';
import style from './styles';
import type {TFormValuesCustom, TFromValuesRegistration, TTabs} from './types';

const useController = (activeTab) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const styles = useStyle(style);

  const dispatch = useDispatch();
  const route = useRoute();

  const modalRef = useRef(null);

  const {userDetails} = route.params || {};
  const {insuranceRequestId, personInfo} = userDetails || {};

  const tabs = useMemo(
    (): TTabs => [
      {text: t('Takaful.SecStep.Tab1')},
      {text: t('Takaful.SecStep.Tab2')},
    ],
    [t]
  );

  const onSubmit = {
    registration: async (values) => {
      try {
        const {
          sequenceNumber,
          ownerID,
          transferOwnership,
        } = values || {};

        const response = await API.API_Calls.Takaful.validateTakafulVehicle({
          insuranceRequestId,
          carOwnerPOINumber:
            transferOwnership == 0 ? ownerID : personInfo?.POINumber,
          carOwnerPOIType: personInfo?.POIType,
          istemaraSequenceNumber: parseInt(sequenceNumber),
          vehicleIdentifierType: '1',
        });

        if (response.withError) throw response;

        navigation.navigate(PrivateRoutes.TAKAFUL.VEHICLE_DETAILS, {
          ...route.params,
          ...values,
          carDetails: values,
          vehicleInfo: response.body,
        });
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    },

    customs: async (values) => {
      try {
        const {customsCardNumber, productionYear, ownerID, transferOwnership} =
          values || {};

        const response = await API.API_Calls.Takaful.validateTakafulVehicle({
          insuranceRequestId,
          carOwnerPOINumber:
            transferOwnership == 0 ? ownerID : personInfo?.POINumber,
          carOwnerPOIType: personInfo?.POIType,
          customsCardNumber: customsCardNumber?.replace?.(/-/g, ''),
          productionYear: parseInt(productionYear),
          vehicleIdentifierType: '2',
        });

        if (response.withError) throw response;

        navigation.navigate(PrivateRoutes.TAKAFUL.VEHICLE_DETAILS, {
          ...route.params,
          ...values,
          carDetails: values,
          vehicleInfo: response.body,
        });
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    },
  };

  const yNTabs = useMemo(
    () => [{text: t('Yes.Tab')}, {text: t('No.Tab')}],
    [t]
  );

  const handleNumberFelid = useCallback((value: string) => {
    const felidValue = value?.replace(/[^0-9.]/g, '');
    return felidValue;
  }, []);

  return {
    t,
    AppStylesV2,
    styles,
    tabs,
    // FormComponent,
    onSubmit,
    modalRef,
    navigation,
    route,
    yNTabs,
    handleNumberFelid,
    FormComponents: {
      registration: RegistrationCardForm,
      customs: CustomsCardForm,
    },
  };
};
export default useController;
