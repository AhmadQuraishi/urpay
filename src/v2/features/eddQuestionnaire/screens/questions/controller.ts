import {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from 'urpay/api';
import {SetToast, SetUserDetails} from 'urpay/redux/redux.actions';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {EddQuestionnaireQuestionType} from '../../api/types.ts';

const useController = () => {
  const dispatch = useDispatch();
  const consumerId = useSelector(getUserConsumerId);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [questions, setQuestions] = useState<EddQuestionnaireQuestionType[]>([]);
  const [responses, setResponses] = useState<Record<string, string>>({});

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const response =
        await API.API_Calls.EddQuestionnaire.getQuestions('EDD');
      if (response.withError) {
        throw response;
      }
      setQuestions(response.body?.questions || []);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setQuestions([]);
    }
    setLoading(false);
  }, [dispatch]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const orderedQuestions = useMemo(() => {
    return (questions || [])
      .filter(question => question?.status !== 'INACTIVE')
      .sort((a, b) => (a?.displayOrder || 0) - (b?.displayOrder || 0));
  }, [questions]);

  const isFormComplete = useMemo(() => {
    const requiredQuestions = orderedQuestions.filter(
      question => question?.isMandate === true,
    );
    if (!requiredQuestions.length) {
      return true;
    }
    return requiredQuestions.every(question => responses[question.id]);
  }, [orderedQuestions, responses]);

  const onSelectAnswer = useCallback(
    (questionId: string, answerId: string) => {
      setResponses(prev => ({...prev, [questionId]: answerId}));
    },
    [],
  );

  const onSubmit = useCallback(async () => {
    if (!isFormComplete || saving) {
      return;
    }
    setSaving(true);
    try {
      const payload = {
        category: 'EDD',
        responses: Object.keys(responses).map(questionId => ({
          questionId,
          answerId: responses[questionId],
        })),
      };
      const response =
        await API.API_Calls.EddQuestionnaire.saveResponses(payload);
      if (response.withError) {
        throw response;
      }
      dispatch(SetUserDetails({isEDDSurveyRequired: false}));
      if (consumerId) {
        try {
          await Util.SharedProcess.GetConsumerDetails(consumerId, true, true);
        } catch (_e) {}
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setSaving(false);
  }, [isFormComplete, responses, saving, dispatch, consumerId]);

  return {
    loading,
    saving,
    orderedQuestions,
    responses,
    isFormComplete,
    onSelectAnswer,
    onSubmit,
  };
};

export default useController;
