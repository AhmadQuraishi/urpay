// @flow
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';

import {SetToast} from 'urpay/redux/redux.actions';

import API from 'src/api';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import {Util} from 'src/util';

import style from './styles';
import type {FormValuesT} from './types';
import {dateServerFormat} from '../../utils';

const useController = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();

  const styles = useStyle(style);

  const dispatch = useDispatch();
  const route = useRoute();

  const onSubmit = useCallback(
    async (values: FormValuesT) => {
      try {
        const parsedDate = values.dateOfBirth;
        const response = await API.API_Calls.Takaful.validateTakafulUser({
          InsuredDateOfBirth: {
            dateType: 'Greg',
            dateOfBirth: dateServerFormat(parsedDate, values.isHijriDate),
          },
          InsuredEmail: values.email,
          InsuredIsCustomer: 'Y',
          InsuredPOINumber: values.holderID,
          InsuredPOIType: Util.Functions.GetIDType(values.holderID),
        });

        if (response.withError === true) {
          throw response;
        } else {
          navigation.navigate(PrivateRoutes.TAKAFUL.VEHICLE_FORM, {
            ...route.params.selectedPlane,
            userDetails: response.body,
          });
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    },
    [navigation, route.params, dispatch]
  );

  return {
    t,
    onSubmit,
    styles,
  };
};
export default useController;
