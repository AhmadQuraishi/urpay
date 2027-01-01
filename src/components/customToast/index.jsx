//@flow
import * as React from 'react';
import {View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import getTestId from 'urpay/utils/getTestId';

import {ClearToast} from 'src/redux/redux.actions';
import {getToastConfig} from 'src/redux/redux.selectors/toast.selector';
import type {ToastType} from 'src/redux/types';

import ModalError from './components/ModalError';
import ToastError from './components/ToastError';
import {useErrorConfig} from './useErrorConfig';

type Props = {
  style?: any,
  isParent?: boolean,
  children?: React.Node,
};
const CustomToast = (props: Props): React.Node => {
  const {children} = props;

  const dispatch = useDispatch();
  const toastState: ToastType = useSelector(getToastConfig);

  const {errorsConfigMap} = useErrorConfig();

  const errorCodeConfig = toastState?.errorCode
    ? errorsConfigMap[toastState.errorCode]
    : null;

  const isModalError = !!errorCodeConfig?.errorType;

  const handleClose = () => {
    dispatch(ClearToast());
  };

  return (
    <View {...getTestId('notification-contaniner')} style={{flex: 1}}>
      {children}
      <ModalError
        config={errorCodeConfig}
        onClose={handleClose}
        visible={isModalError}
      />
      <ToastError
        display={!isModalError}
        onClose={handleClose}
        isParent={props.isParent}
        style={props.style}
      />
    </View>
  );
};

export default CustomToast;
