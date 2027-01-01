//@flow
import {useMemo, useState, useRef, useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';

import {useCardsContext} from '../../../../context';
import {Util} from 'src/util';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {InfoModelRef} from 'src/v2/components/templates/sheets/infoModal';
import {formatDate} from '../../../../util/functions';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';
import {CARD_STATUS} from 'src/v2/features/cards/util/constants';

export interface SuspendTypeData {
  title?: LabelTranslationType;
  description?: LabelTranslationType;
  buttonLabel?: LabelTranslationType;
  status?: string;
  isLocked?: boolean;
  message?: LabelTranslationType;
}

export const useLockUnlockCardController = () => {
  const [submitting, setSubmitting] = useState(false);
  const [lockedDays, setLockedDays] = useState(0);
  const [loading, setLoading] = useState(false);
  const infoModalRef = useRef<InfoModelRef>(null);

  const {cardsDetails, getCardDetails, onRefresh} = useCardsContext();
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const cardStatus = cardsDetails?.cardStatus;

  const getSystemParameters = useCallback(async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Cards.getSystemParametersList({
        systemParametersNames: ['MAX_LOCK_CARD_DAYS'],
      });
      if (response.withError) {
        throw response;
      }
      setLockedDays(response?.body?.systemParameters[0]?.value);
    } catch (e) {
      const error = e as any;
      dispatch(SetToast(API.getErrorMessage(error.errorCode, error), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const lockUnlockModalToggle = useCallback(async () => {
    await getSystemParameters();
    infoModalRef.current?.open();
  }, [getSystemParameters]);

  const closeModal = useCallback(() => {
    infoModalRef.current?.close();
  }, []);

  const canLockAndUnlockCard = useMemo(() => {
    return [CARD_STATUS.TEMPORARY_BLOCK, CARD_STATUS.NORMAL].includes(
      cardStatus
    );
  }, [cardStatus]);

  const content = useCardsContent('LOCK');

  const suspendTypeData = useMemo(() => {
    if (cardStatus === CARD_STATUS.TEMPORARY_BLOCK) {
      return {
        title: content.unlockTitle,
        description: {
          ...content.unlockDes,
          interpolationMap: {value: lockedDays},
        },
        buttonLabel: content.unlockBtn,
        status: 'NORMAL',
        isLocked: true,
        message: content.unlockMessage,
      };
    } else {
      return {
        title: content.lockTitle,
        description: {
          ...content.lockDes,
          interpolationMap: {value: lockedDays},
        },
        buttonLabel: content.lockBtn,
        status: 'Temporary Block',
        isLocked: false,
        message: content.lockMessage,
      };
    }
  }, [cardStatus, content, lockedDays]);

  const callAPI = useCallback(
    async (
      status: string,
      isLocked: boolean,
      message: LabelTranslationType
    ) => {
      setSubmitting(true);

      const statusCode = Util.Constants.CARDS_STATUS.find(
        (o) => o.label === status
      );
      const date = formatDate(cardsDetails.expiryDate);

      try {
        const response =
          await API.API_Calls.CardsV2.creditCardStatusUpdateInquiry({
            CardIdentifier: {
              Vpan: cardsDetails.vPan,
              SequenceNumber: 0,
              ExpiryDate: date,
            },
            NewStatus: statusCode?.value || '',
            ForceUpdate: isLocked,
            User: 'string',
            Description: 'string',
            RequestSource: 0,
            UpdateAllCards: false,
          });

        if (response.withError === true || typeof response.body === 'string') {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setSubmitting(false);
          return;
        } else {
          // Close modal and show success before refreshing data
          closeModal();
          setSubmitting(false);
          const messageKey = typeof message === 'string' ? message : message.key;
          dispatch(SetToast(t(messageKey), 'success'));

          // Refresh data after modal is closed
          await onRefresh?.();
          await getCardDetails?.(cardsDetails.vPan);
        }
      } catch (e) {
        const error = e as any;
        dispatch(
          SetToast(API.getErrorMessage(error.errorCode, error), 'danger')
        );
        setSubmitting(false);
        return;
      }
    },
    [cardsDetails, dispatch, t, getCardDetails, onRefresh]
  );

  const shouldShowComponent = useMemo(() => {
    if (!cardStatus || cardStatus === CARD_STATUS.PREMIUM_DEACTIVATED) {
      return false;
    }
    return true;
  }, [cardStatus]);

  return {
    // State
    submitting,
    loading,
    infoModalRef,
    cardStatus,
    lockedDays,

    // Computed values
    canLockAndUnlockCard,
    shouldShowComponent,
    suspendTypeData,

    // Actions
    lockUnlockModalToggle,
    closeModal,
    callAPI,
  };
};
