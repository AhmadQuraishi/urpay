import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import SadadUtils from 'src/v2/features/sadad/util';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';

export const useEditBillController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadEditBill'>>();

  const {alias, billId} = route.params?.bill || {};

  const [name, setName] = useState(alias);
  const [loading, setLoading] = useState(false);

  const isDisabled = !name || alias === name || loading;

  const onChangeName = (value: string) => {
    if (!value || SadadUtils.ValidateBillAlias(value)) {
      setName(value);
    }
  };

  const onPressEdit = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.SADADv2.UpdateSadadBill({
        billId,
        alias: name!,
      });
      if (response.withError) {
        throw response;
      }
       dispatch(SetToast(t('SadadN.EditBill.SuccessMsg'), 'success'));
      navigation.popToTop();
      navigation.goBack();
    } catch (e: any) {
      console.error({onPressEditError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [billId, dispatch, name, navigation]);

  return {
    name,
    loading,
    onPressEdit,
    onChangeName,
    isDisabled,
  };
};
