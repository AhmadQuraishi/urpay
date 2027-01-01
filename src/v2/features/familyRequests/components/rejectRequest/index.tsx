import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {SetToast, setFamilyCount} from 'urpay/redux/redux.actions';
import {getUserPendingLinkToFamilyRequestsCount} from 'urpay/redux/redux.selectors';
import {BottomSheet, BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import ScreenFooter from 'src/v2/components/molecules/screenFooter';
import TextAreaField from 'src/v2/components/atoms/textAreaField';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import {FamilyRequestItem} from '../../api/types';
import {updateFamilyRequest, getErrorMessage} from '../../api';
import {REJECT_REASON_CODES} from '../../constant';
import {isDelinkOrMobileChange} from '../../utils/isDelinkOrMobileChange';
import Cell from '../cell';
import styles from './styles';

export interface RejectFamilyRequestRef {
  open: () => void;
  close: () => void;
}

type RejectFamilyRequestProps = {
  selectedItem: FamilyRequestItem | null;
  updateStatuses: () => void;
  closeResult?: () => void;
};

const REASON_CODE_MAP: Record<number, string> = {
  1: REJECT_REASON_CODES.DONT_KNOW_PERSON,
  2: REJECT_REASON_CODES.WRONG_MOBILE,
  3: REJECT_REASON_CODES.OTHER,
};

const RejectFamilyRequest = forwardRef<
  RejectFamilyRequestRef,
  RejectFamilyRequestProps
>(({selectedItem, updateStatuses, closeResult}, ref) => {
  const viewStyles = useStyle(styles);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const bottomSheetRef = useRef<BottomSheetRef>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const pendingLinkToFamilyRequestsCount = useSelector(
    getUserPendingLinkToFamilyRequestsCount,
  );

  const showOnlyInput = useMemo(
    () => isDelinkOrMobileChange(selectedItem?.type),
    [selectedItem?.type],
  );

  useEffect(() => {
    if (showOnlyInput) setSelectedIndex(3);
  }, [showOnlyInput]);

  const open = useCallback(() => bottomSheetRef.current?.open(), []);
  const close = useCallback(() => bottomSheetRef.current?.close(), []);

  useImperativeHandle(ref, () => ({
    open,
    close: () => {
      close();
      closeResult?.();
    },
  }));

  const isSubmitDisabled = useMemo(
    () => !selectedIndex || (selectedIndex === 3 && !reason.trim()),
    [selectedIndex, reason],
  );

  const rejectFamilyRequest = useCallback(async () => {
    setSubmitting(true);
    try {
      const response = await updateFamilyRequest({
        familyRequestId: selectedItem?.id as string,
        action: 'REJECT',
        reasonCode: REASON_CODE_MAP[selectedIndex],
        reason: reason ? reason : undefined,
      });
      setSubmitting(false);
      close();
      if (response.withError === true) {
        dispatch(SetToast(getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      if (pendingLinkToFamilyRequestsCount) {
        dispatch(
          setFamilyCount({
            count: pendingLinkToFamilyRequestsCount.count - 1,
            source: 'familyRequests',
          }),
        );
      }
      dispatch(SetToast(t('FWRevamp.RejectSuccess.SuccessMsg'), 'success'));
      updateStatuses();
    } catch (e: any) {
      setSubmitting(false);
      close();
      dispatch(SetToast(getErrorMessage(e?.errorCode, e), 'danger'));
    }
  }, [
    selectedItem?.id,
    selectedIndex,
    reason,
    dispatch,
    t,
    updateStatuses,
    pendingLinkToFamilyRequestsCount,
    close,
  ]);

  const onSelectOption = useCallback(
    (_item: unknown, index: number) => setSelectedIndex(index),
    [],
  );

  const footerComponent = useMemo(
    () => (
      <ScreenFooter
        primaryButton={{
          label: {key: 'Reject.Button'},
          onPress: rejectFamilyRequest,
          disabled: isSubmitDisabled,
          loading: submitting,
        }}
        secondaryButton={{
          label: {key: 'Back.Button'},
          onPress: close,
        }}
      />
    ),
    [rejectFamilyRequest, isSubmitDisabled, submitting, close],
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      sheetSize="L"
      title={{key: 'FWRevamp.Reject.Title'}}
      subtitle={{key: 'FWRevamp.Reject.Description'}}
      avoidKeyboard
      scrollEnabled
      footerComponent={footerComponent}>
      <View style={viewStyles.content}>
        {showOnlyInput ? null : (
          <>
            <Cell
              item={{titleKey: 'HelpSupport.RejectionReason.Option1'}}
              index={1}
              onPress={onSelectOption}
              isSelected={selectedIndex === 1}
            />
            <Cell
              item={{titleKey: 'HelpSupport.RejectionReason.Option2'}}
              index={2}
              onPress={onSelectOption}
              isSelected={selectedIndex === 2}
            />
          </>
        )}
        {selectedIndex === 3 || showOnlyInput ? (
          <View style={viewStyles.inputWrapper}>
            <TextAreaField
              placeholder={t('EnterReson.Placeholder')}
              value={reason}
              onTextChange={setReason}
              maxLength={200}
              numberOfLines={3}
            />
          </View>
        ) : (
          <Cell
            item={{titleKey: 'HelpSupport.RejectionReason.Option3'}}
            index={3}
            onPress={onSelectOption}
            isSelected={selectedIndex === 3}
          />
        )}
      </View>
    </BottomSheet>
  );
});

RejectFamilyRequest.displayName = 'RejectFamilyRequest';

export default RejectFamilyRequest;
