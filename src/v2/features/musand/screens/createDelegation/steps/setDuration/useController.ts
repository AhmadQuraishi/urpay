import {useCallback, useContext, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import {useTheme} from 'src/Theme/useTheme';
import API from 'src/api';
import {IFlexablePickerOnClick} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/interface';
import {SetToast} from 'urpay/redux/redux.actions';
import {buildDelegationWritePayload} from '../../utils';
import {CreateDelegationFlowContext} from '../../index';
import {DelegationDuration} from '../../types';
import {NOTE_MAX_LEN} from '../../constants';
import {CreateDelegationScreens} from '../../../../constants';

function toMonthKey(m: moment.Moment): string {
  return m.clone().startOf('month').locale('en').format('YYYY-MM');
}

const useController = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const ctx = useContext(CreateDelegationFlowContext);

  const [startMoment, setStartMoment] = useState<moment.Moment | null>(null);
  const [endMoment, setEndMoment] = useState<moment.Moment | null>(null);
  const [note, setNote] = useState('');
  const [validating, setValidating] = useState(false);

  const startMinDate = useMemo(() => moment().startOf('month').toDate(), []);

  const endMinDate = useMemo(
    () =>
      startMoment ? startMoment.clone().startOf('month').toDate() : undefined,
    [startMoment],
  );

  const canSubmit = useMemo(() => {
    if (!startMoment || !endMoment) {return false;}
    return endMoment
      .clone()
      .startOf('month')
      .isSameOrAfter(startMoment.clone().startOf('month'), 'month');
  }, [startMoment, endMoment]);

  const onStartMonthChange = useCallback<IFlexablePickerOnClick>(({startDate}) => {
    if (!startDate) {return;}
    setStartMoment(moment(startDate).startOf('month'));
    setEndMoment(null);
  }, []);

  const onEndMonthChange = useCallback<IFlexablePickerOnClick>(({startDate}) => {
    if (!startDate) {return;}
    setEndMoment(moment(startDate).startOf('month'));
  }, []);

  const onNext = useCallback(async () => {
    if (!canSubmit || !startMoment || !endMoment) {return;}
    const selectedEmployees = ctx?.states?.selectedEmployees ?? [];
    const selectedContact = ctx?.states?.selectedContact;
    if (!selectedContact?.mobile || selectedEmployees.length === 0) {return;}

    const startMonthIso = toMonthKey(startMoment);
    const endMonthIso = toMonthKey(endMoment);

    const validatePayload = buildDelegationWritePayload({
      delegatedMobileNumber: selectedContact.mobile,
      delegationEmployees: selectedEmployees,
      startMonthIso,
      endMonthIso,
      note,
    });

    if (!validatePayload) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'warning'));
      return;
    }

    setValidating(true);
    try {
      const res: any =
        await API.API_Calls.Musand.validateMusanedDelegationRequest(
          validatePayload,
        );
      if (res?.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'warning'));
        return;
      }
      const duration: DelegationDuration = {
        startMonthIso,
        endMonthIso,
        note: note.trim(),
      };
      ctx?.states?.setDuration(duration);
      ctx?.goToScreen(CreateDelegationScreens.CONFIRMATION);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'warning'));
    } finally {
      setValidating(false);
    }
  }, [canSubmit, startMoment, endMoment, note, ctx, dispatch, t]);

  return {
    AppStylesV2,
    startMoment,
    endMoment,
    startMinDate,
    endMinDate,
    note,
    onNoteChange: setNote,
    onStartMonthChange,
    onEndMonthChange,
    canSubmit,
    validating,
    onNext,
    noteMaxLen: NOTE_MAX_LEN,
  };
};

export default useController;
