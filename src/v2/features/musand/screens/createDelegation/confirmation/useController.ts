import {useCallback, useContext, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import type {AppStylesV2Type} from 'src/AppV2.style';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {buildDelegationWritePayload, formatDelegationMonthYear} from '../utils';
import {CreateDelegationFlowContext} from '../index';
import {CreateDelegationScreens} from '../../../constants';

const useController = ({AppStylesV2}: {AppStylesV2: AppStylesV2Type}) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const ctx = useContext(CreateDelegationFlowContext);
  const [submitting, setSubmitting] = useState(false);
  const selectedEmployees = ctx?.states?.selectedEmployees ?? [];
  const selectedContact = ctx?.states?.selectedContact ?? null;
  const duration = ctx?.states?.duration ?? null;

  const startLabel = useMemo(
    () => formatDelegationMonthYear(duration?.startMonthIso),
    [duration?.startMonthIso]
  );

  const endLabel = useMemo(
    () => formatDelegationMonthYear(duration?.endMonthIso),
    [duration?.endMonthIso]
  );

  const totalText = useMemo(() => {
    const total = selectedEmployees.reduce(
      (s, e) => s + (Number(e.payrollAmt) || 0),
      0
    );
    return `${t('general.sar')} ${Util.Functions.MoneyFormat(total)}`;
  }, [selectedEmployees, t]);

  const onEditEmployees = useCallback(() => {
    ctx?.goToScreen(CreateDelegationScreens.SELECT_EMPLOYEES);
  }, [ctx]);

  const onEditContact = useCallback(() => {
    ctx?.goToScreen(CreateDelegationScreens.SELECT_CONTACT);
  }, [ctx]);

  const onEditDuration = useCallback(() => {
    ctx?.goToScreen(CreateDelegationScreens.SET_DURATION);
  }, [ctx]);

  const employeesCellData = useMemo<ICellViewProps[]>(
    () =>
      selectedEmployees.map((emp) => ({
        id: emp.id,
        avatar: {
          imageName: emp.image || '',
          size: 'small' as const,
          text: emp.laborName,
          badgeIconName: emp.urpayUserFlag ? 'UrpayBadge' : undefined,
        },
        title: emp.laborName,
        subtitle: emp.occupationNameEn || undefined,
        amount: emp.payrollAmt,
        currency: t('general.sar'),
      })),
    [selectedEmployees, t]
  );

  const delegateeCellData = useMemo<ICellViewProps[]>(
    () =>
      selectedContact
        ? [
            {
              id: 'delegatee',
              avatar: {size: 'medium' as const, text: selectedContact.fullName},
              title: selectedContact.fullName,
              subtitle: selectedContact.mobile,
            },
          ]
        : [],
    [selectedContact]
  );

  const overviewCellData = useMemo<IKeyValViewProps[]>(
    () => [
      {
        id: 'start',
        title: {key: 'neopMusaned.Delegation.Label1'},
        subtitle: startLabel,
        trailingIconProps: {
          name: 'edit',
          fill: AppStylesV2.content_action,
          width: 16,
          height: 16,
          onPress: onEditDuration,
        },
      },
      {
        id: 'end',
        title: {key: 'neopMusaned.Delegation.Label2'},
        subtitle: endLabel,
        trailingIconProps: {
          name: 'edit',
          fill: AppStylesV2.content_action,
          width: 16,
          height: 16,
          onPress: onEditDuration,
        },
      },
      {
        id: 'total',
        title: {key: 'neopMusaned.DelConfirm.Title', interpolationMap: {value: selectedEmployees.length}},
        subtitle: totalText,
      },
    ],
    [
      startLabel,
      endLabel,
      totalText,
      onEditDuration,
      AppStylesV2.content_action,
    ]
  );

  const notesCellData = useMemo<ICellViewProps[]>(
    () => (duration?.note ? [{id: 'note', subtitle: duration.note}] : []),
    [duration?.note]
  );

  const onConfirm = useCallback(async () => {
    if (
      !selectedContact?.mobile ||
      selectedEmployees.length === 0 ||
      !duration?.startMonthIso ||
      !duration?.endMonthIso
    ) {
      return;
    }

    const payload = buildDelegationWritePayload({
      delegatedMobileNumber: selectedContact.mobile,
      delegationEmployees: selectedEmployees,
      startMonthIso: duration.startMonthIso,
      endMonthIso: duration.endMonthIso,
      note: duration.note ?? '',
    });

    if (!payload) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'warning'));
      return;
    }

    setSubmitting(true);
    try {
      const res: any =
        await API.API_Calls.Musand.createMusanedDelegationRequest(payload);
      if (res?.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode, res), 'warning'));
        return;
      }
      ctx?.states?.setReferenceNumber(
        res?.body?.delegationRequestId ?? res?.delegationRequestId
      );
      ctx?.goToScreen(CreateDelegationScreens.SUCCESS);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'warning'));
    } finally {
      setSubmitting(false);
    }
  }, [ctx, selectedContact, selectedEmployees, duration, dispatch, t]);

  return {
    selectedEmployees,
    employeesCellData,
    delegateeCellData,
    overviewCellData,
    notesCellData,
    submitting,
    onConfirm,
    onEditEmployees,
    onEditContact,
    onEditDuration,
  };
};

export default useController;
