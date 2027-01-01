import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {SetToast, setUserUpgradeConsumerRules} from 'urpay/redux/redux.actions';
import {BottomSheet, BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import ScreenFooter from 'src/v2/components/molecules/screenFooter';
import {FamilyRequestItem} from '../../api/types';
import {
  updateFamilyRequest,
  getUpgradeConsumerRules,
  getErrorMessage,
} from '../../api';
import {isChangeMobileType, isDelinkType} from '../../utils/isDelinkOrMobileChange';

export interface CancelFamilyRequestRef {
  open: () => void;
  close: () => void;
}

type CancelFamilyRequestProps = {
  selectedItem: FamilyRequestItem | null;
  updateStatuses: () => Promise<void> | void;
};

const CancelFamilyRequest = forwardRef<
  CancelFamilyRequestRef,
  CancelFamilyRequestProps
>(({selectedItem, updateStatuses}, ref) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const [isCanceling, setIsCanceling] = useState(false);
  const bottomSheetRef = useRef<BottomSheetRef>(null);

  const open = useCallback(() => bottomSheetRef.current?.open(), []);
  const close = useCallback(() => bottomSheetRef.current?.close(), []);

  useImperativeHandle(ref, () => ({open, close}));

  const getRules = useCallback(async () => {
    try {
      const response = await getUpgradeConsumerRules();
      dispatch(setUserUpgradeConsumerRules(response.body));
    } catch {
      // Non-blocking rules refresh
    }
  }, [dispatch]);

  const cancelFamilyRequest = useCallback(async () => {
    setIsCanceling(true);
    try {
      const response = await updateFamilyRequest({
        familyRequestId: selectedItem?.id as string,
        action: 'CANCEL',
      });
      setIsCanceling(false);
      close();
      if (response.withError === true) {
        dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      if (isChangeMobileType(selectedItem?.type)) {
        dispatch(SetToast(t('FWRevamp.NewRequest.SuccessMsg'), 'success'));
      } else if (isDelinkType(selectedItem?.type)) {
        dispatch(SetToast(t('FWRevamp.DelinkRequest.SuccessMsg'), 'success'));
      } else {
        dispatch(SetToast(t('FWRevamp.LinkRequest.SuccessMsg'), 'success'));
      }
      updateStatuses();
    } catch (e: any) {
      setIsCanceling(false);
      close();
      dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
    } finally {
      await getRules();
    }
  }, [dispatch, t, selectedItem?.type, selectedItem?.id, updateStatuses, getRules, close]);

  const footerComponent = useMemo(
    () => (
      <ScreenFooter
        horizontal
        secondaryButton={{
          label: {key: 'NoThanks.Button'},
          onPress: close,
        }}
        primaryButton={{
          label: {key: 'CancelRequest.Button'},
          onPress: cancelFamilyRequest,
          loading: isCanceling,
        }}
      />
    ),
    [close, cancelFamilyRequest, isCanceling],
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      sheetSize="S"
      title={{key: 'FWRevamp.CancelReq.Title'}}
      subtitle={{key: 'FWRevamp.CancelReq.Decription'}}
      footerComponent={footerComponent}
    />
  );
});

CancelFamilyRequest.displayName = 'CancelFamilyRequest';

export default CancelFamilyRequest;
