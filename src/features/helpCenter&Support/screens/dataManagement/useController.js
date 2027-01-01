import {useRef} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';
import {HELP_CENTER_ROUTES} from '../../constants';
import {getDataManagementActions} from '../../utils';

export function useController(props) {
  const navigation = useNavigation();
  const openModal = useRef();
  const dispatch = useDispatch();

  const DATA_MANAGMEWNT_ACTIONS = getDataManagementActions();

  const submitHandler = async (values) => {
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: values.code,
        caseDescription: '',
        attributes: [],
      });
      if (response.withError === true) {
        if (response.errorCode === 'E219033') {
          openModal.current?.open();
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } else {
        // success page
        navigation.navigate(HELP_CENTER_ROUTES.success, {
          caseNumber: response?.body?.body?.caseNumber,
        });
      }
    } catch (error) {
      console.log('🚀 ~ submitHandler ~ error:', error);
      if (error.errorCode === 'E219033') {
        openModal.current?.open();
      } else {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      }
    }
  };

  const onCancel = () => {
    navigation.goBack();
  };

  const goBack = () => {
    navigation.goBack();
  };

  return {
    openModal,
    dispatch,
    submitHandler,
    onCancel,
    goBack,
    DATA_MANAGMEWNT_ACTIONS,
  };
}
