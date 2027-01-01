import React, {forwardRef, useCallback, useImperativeHandle, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {getUserConsumerFirstName} from 'src/redux/redux.selectors';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants.ts';
import InfoModal, {
  InfoModelRef,
} from 'src/v2/components/templates/sheets/infoModal';
import {useTheme} from 'src/Theme/useTheme';
import {createFamilyRequest} from "src/v2/features/familyRequests/api";

interface UnlinkParentModalProps {
  hasPendingDelinkRequest: boolean;
  onRequestCreated: () => void;
}

const UnlinkParentModal = forwardRef<InfoModelRef, UnlinkParentModalProps>(
  ({hasPendingDelinkRequest, onRequestCreated}, ref) => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const {AppStylesV2} = useTheme();
    const consumerFirstName = useSelector(getUserConsumerFirstName);
    const modalRef = useRef<InfoModelRef>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.open(),
      close: () => modalRef.current?.close(),
    }));

    const submitDelinkRequest = useCallback(async () => {
      if (hasPendingDelinkRequest || isSubmitting) {
        return;
      }

      setIsSubmitting(true);
      try {
        const response = await createFamilyRequest({
          familyMemberFirstNameEn: consumerFirstName.en,
          familyMemberFirstNameAr: consumerFirstName.ar,
          familyRequestType: 'DELINK_FROM_FAMILY',
          receiverMobileNumber: undefined,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          onRequestCreated();
          dispatch(SetToast(t('FamilyRequest.Delink.SuccessMsg'), 'success'));
        }
      } catch (error: any) {
        dispatch(SetToast(API.getErrorMessage(error?.errorCode, error), 'danger'));
      } finally {
        setIsSubmitting(false);
        modalRef.current?.close();
      }
    }, [
      consumerFirstName,
      dispatch,
      hasPendingDelinkRequest,
      isSubmitting,
      onRequestCreated,
      t,
    ]);

    return (
      <InfoModal
        ref={modalRef}
        icon={{
          name: 'AlertSquare',
          backgroundColor: AppStylesV2.background_light_negative,
          color: AppStylesV2.background_negative,
        }}
        titleLabel={{key: 'FamilyWallet.UnlinkR.eq.Title3'}}
        messageLabel={{key: 'FamilyWallet.UnlinkReq.Description2'}}
        primaryButton={{
          label: {key: 'SendRequest.Button'},
          action: submitDelinkRequest,
          type: BUTTON_TYPES.NEGATIVE_DARK_STATE,
          loading: isSubmitting,
          preventAutoClose: true,
        }}
        secondaryButton={{
          label: {key: 'NoThanks.Button'},
          action: () => {},
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
          disable: isSubmitting,
        }}
        isOpen={false}
      />
    );
  },
);

UnlinkParentModal.displayName = 'UnlinkParentModal';

export default React.memo(UnlinkParentModal);
