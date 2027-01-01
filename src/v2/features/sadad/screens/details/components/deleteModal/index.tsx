import React, {memo, useCallback} from 'react';
import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';

import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  modalRef: any;
  billId: string;
  title?: string;
  description?: string;
  deleteLabel?: string;
  cancelLabel?: string;
  onDeleteSuccess?: (billId: string) => any;
  setLoading: (flag: boolean) => any;
};

export type DeleteBillRef = {
  open: () => void;
  close: () => void;
};

const DeleteModal: React.FC<Props> = (props) => {
  const [deleting, setDeleting] = useState(false);

  const dispatch = useDispatch();
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation<any>();

  const {
    modalRef,
    billId,
    title,
    description,
    deleteLabel,
    cancelLabel,
    setLoading,
    onDeleteSuccess,
  } = props;

  const onPressCancel = useCallback(() => {
    modalRef.current?.close();
  }, []);

  const onPressDelete = useCallback(async () => {
    try {
      onPressCancel();
      setLoading(true);
      const response = await API.API_Calls.SADADv2.DeleteSadadBill({billId});
      setDeleting(false);
      if (response.withError) {
        throw response;
      }
      dispatch(SetToast({key: 'neoC&P.BBDelete.SuccessMsg1'}, 'success'));
      if (typeof onDeleteSuccess === 'function') {
        onDeleteSuccess(billId);
      } else {
        navigation.popToTop()
        navigation.goBack();
      }
    } catch (e: any) {
      console.error('DeleteSadadBill', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <InfoModal
      ref={modalRef}
      isOpen={false}
      titleLabel={title ?? {key: 'neoC&P.BBDelete.Title1'}}
      messageLabel={description ?? {key: 'neoC&P.BBDelete.Des1'}}
      icon={{
        name: 'DeleteII',
        color: AppStylesV2.background_negative,
        backgroundColor: AppStylesV2.background_light_negative,
      }}
      primaryButton={{
        disable: deleting,
        type: 'negative_dark_state',
        label: deleteLabel || {key: 'Delete.Button'},
        action: onPressDelete,
      }}
      secondaryButton={{
        label: cancelLabel || {key: 'NoThanks.Button'},
        action: onPressCancel,
      }}
    />
  );
};

export default memo(DeleteModal);
