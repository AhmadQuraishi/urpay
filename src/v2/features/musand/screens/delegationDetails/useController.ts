import {useCallback, useEffect, useMemo, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import API from 'src/api';
import languageUtil from 'src/util/languageUtil';
import {SetToast} from 'src/redux/redux.actions';
import {getUserConsumerId} from 'src/redux/redux.selectors';
import {
  MUSAND_DELEGATED_LABORER_STATUS,
  MUSAND_DELEGATION_MODE,
} from '../../constants';
import {formatDate} from '../../utils/utils';
import type {
  DelegationDetailsRouteParams,
  DelegationDuration,
  DelegationParticipant,
  DelegationPayerInfo,
} from './types';
import {MUSTANED_DELEGATIONS_PENDING_REQUESTS} from 'src/v2/features/transfers/hooks/useMusand';
import {DeviceEventEmitter} from 'react-native';

const DECISION_KEY = {
  ACCEPT: 'accept',
  REJECT: 'reject',
} as const;

type DecisionKey = typeof DECISION_KEY[keyof typeof DECISION_KEY];

const useController = () => {
  const {t} = useTranslation();
  const route = useRoute();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const consumerId = useSelector(getUserConsumerId);

  const {mode, delegationRequestId, showPendingRequestActions} =
    (route.params || {}) as DelegationDetailsRouteParams;

  const isPendingRequestReview =
    mode === MUSAND_DELEGATION_MODE.TO_ME && Boolean(showPendingRequestActions);

  const getFullName = useCallback(
    (consumer: Record<string, any>) =>
      languageUtil
        .translate({
          en: consumer.consumerNameEn?.fullName,
          ar: consumer.consumerNameAr?.fullName,
        })
        ?.trim(),
    []
  );

  const [detailsLoading, setDetailsLoading] = useState(true);
  const [payer, setPayer] = useState<DelegationPayerInfo | null>(null);
  const [delegatedTo, setDelegatedTo] = useState<DelegationPayerInfo | null>(
    null
  );
  const [participants, setParticipants] = useState<DelegationParticipant[]>([]);
  const [duration, setDuration] = useState<DelegationDuration | null>(null);
  const [pendingDecisionLoading, setPendingDecisionLoading] = useState<
    false | DecisionKey
  >(false);

  useEffect(() => {
    if (!mode || !delegationRequestId) {
      navigation.goBack();
    }
  }, [mode, delegationRequestId, navigation]);

  const fetchData = useCallback(async () => {
    if (!delegationRequestId || !consumerId) return;
    setDetailsLoading(true);

    const query =
      mode === MUSAND_DELEGATION_MODE.TO_ME
        ? {delegatedConsumerId: consumerId}
        : {createdConsumerId: consumerId};

    try {
      const res: any = await (API.API_Calls.Musand as any)
        .getMusanedDelegatedRequestDetails({delegationRequestId, ...query});

      if (res?.withError || !res?.delegationRequest) {
        dispatch(SetToast(API.getErrorMessage(res?.errorCode, res), 'warning'));
        navigation.goBack();
        return;
      }

      const req = res.delegationRequest;
      const details = req.delegationRequestDetails ?? req;
      const laborers: Record<string, any>[] = req.delegatedLaborers ?? [];

      if (mode === MUSAND_DELEGATION_MODE.TO_ME) {
        const created = details.createdConsumer ?? {};
        setPayer({
          fullName: getFullName(created),
          phone: created.mobile ?? '',
          image: created.image,
        });
      } else {
        const delegated = details.delegatedConsumer ?? {};
        setDelegatedTo({
          fullName: getFullName(delegated),
          phone: delegated.mobile ?? '',
          image: delegated.image,
        });
      }

      setParticipants(
        laborers
          .map((l): DelegationParticipant | null => {
            const id = String(
              l.laborerPoi?.poiNumber ?? l.laborID ?? l.id ?? ''
            ).trim();
            if (!id) return null;
            return {
              id,
              name: l.laborerName ?? l.laborName ?? '',
              image: l.image,
              occupationName: l.occupationType ?? l.occupationName,
              occupationNameEn: l.occupationType ?? l.occupationNameEn,
              payrollAmt: Number(l.monthlySalaryAmount ?? l.payrollAmt ?? 0),
              urpayUserFlag: Boolean(l.isUrpayUser ?? l.urpayUserFlag),
            };
          })
          .filter(Boolean) as DelegationParticipant[]
      );

      if (details.startMonth || details.endMonth) {
        setDuration({
          startLabel: details.startMonth
            ? formatDate(details.startMonth, 'MMMM, YYYY')
            : '—',
          endLabel: details.endMonth
            ? formatDate(details.endMonth, 'MMMM, YYYY')
            : '—',
        });
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'warning'));
      navigation.goBack();
    } finally {
      setDetailsLoading(false);
    }
  }, [delegationRequestId, consumerId, mode, dispatch, navigation, getFullName]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const submitPendingRequestDecision = useCallback(
    async (
      newStatus:
        | typeof MUSAND_DELEGATED_LABORER_STATUS.APPROVED
        | typeof MUSAND_DELEGATED_LABORER_STATUS.REJECTED
    ) => {
      if (!isPendingRequestReview) return;
      const key =
        newStatus === MUSAND_DELEGATED_LABORER_STATUS.APPROVED
          ? DECISION_KEY.ACCEPT
          : DECISION_KEY.REJECT;
      setPendingDecisionLoading(key);
      try {
        const res: any = await (
          API.API_Calls.Musand as any
        ).updateMusanedDelegationRequestStatus({
          delegationRequestId,
          newStatus,
        });
        if (res?.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(res.errorCode, res), 'warning')
          );
          return;
        }
        dispatch(
          SetToast(
            newStatus === MUSAND_DELEGATED_LABORER_STATUS.APPROVED
              ? t('neopMusaned.Pending.SuccessMsg2')
              : t('neopMusaned.Pending.SuccessMsg1'),
            'success'
          )
        );
        navigation.goBack();
        DeviceEventEmitter.emit(
          MUSTANED_DELEGATIONS_PENDING_REQUESTS,
          newStatus
        );
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'warning'));
      } finally {
        setPendingDecisionLoading(false);
      }
    },
    [isPendingRequestReview, delegationRequestId, dispatch, t, navigation]
  );

  const goBack = useCallback(() => navigation.goBack(), [navigation]);

  const onParticipantPress = useCallback(
    (participant: DelegationParticipant) => {
      navigation.navigate(PrivateRoutes.MUSAND.EMPLOYEE_DETAILS, {
        details: {
          laborID: participant.id,
          laborName: participant.name,
          image: participant.image,
          occupationNameEn:
            participant.occupationNameEn ?? participant.occupationName,
          payrollAmt: participant.payrollAmt,
          urpayUserFlag: participant.urpayUserFlag,
        },
        userId: participant.id,
      });
    },
    [navigation]
  );

  const isToMe = useMemo(() => mode === MUSAND_DELEGATION_MODE.TO_ME, [mode]);

  const footerProps = useMemo(() => {
    if (detailsLoading || !isPendingRequestReview) return undefined;
    return {
      secondaryButton: {
        label: {key: 'Reject.Button'},
        onPress: () =>
          submitPendingRequestDecision(
            MUSAND_DELEGATED_LABORER_STATUS.REJECTED
          ),
        loading: pendingDecisionLoading === DECISION_KEY.REJECT,
        disabled: pendingDecisionLoading !== false,
      },
      primaryButton: {
        label: {key: 'Accept.Button'},
        onPress: () =>
          submitPendingRequestDecision(
            MUSAND_DELEGATED_LABORER_STATUS.APPROVED
          ),
        loading: pendingDecisionLoading === DECISION_KEY.ACCEPT,
        disabled: pendingDecisionLoading !== false,
      },
      horizontal: true,
    };
  }, [
    detailsLoading,
    isPendingRequestReview,
    pendingDecisionLoading,
    submitPendingRequestDecision,
  ]);

  return {
    t,
    mode,
    isToMe,
    goBack,
    detailsLoading,
    payer,
    delegatedTo,
    participants,
    duration,
    footerProps,
    onParticipantPress,
  };
};

export default useController;
