// @flow

import {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch} from 'react-redux';
import uuid from 'react-native-uuid';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import i18n from 'src/i18next/i18n';
import {Util} from 'urpay/utils';
import usePoliticalToggle from 'src/hooks/usePoliticalToggle';
import {useTranslation} from 'react-i18next';

type UsePepFlowParams = {
  userConsumerId: string,
  userPoiNumber: string,
  source?: 'P' | 'R',
  initialRelated?: boolean,
};

export const usePepFlow = ({
  userConsumerId,
  userPoiNumber,
  source = 'P',
  initialRelated = false,
}: UsePepFlowParams) => {
  const dispatch = useDispatch();

  const isPepFlowEntitled = Util.Functions.IsItemEntitled(
    Util.Constants.ITEM_ENTITLEMENTS.PEP_FLOW
  ).entitled;

  const {
    isPoliticallyRelated,
    politicalRelationType,
    pendingPoliticalRelationType,
    showPoliticalModal,
    setPendingPoliticalRelationType,
    setPoliticalRelationType,
    onPoliticalToggle,
    onPoliticalCancel,
    onPoliticalSave,
  } = usePoliticalToggle({initialRelated, isModalEntitled: isPepFlowEntitled});

  const [pepPosition, setPepPosition] = useState<string>('');
  const [relationshipType, setRelationshipType] = useState<?string>(null);
  const [closeAssociateType, setCloseAssociateType] = useState<?string>(null);
  const [pepQuestions, setPepQuestions] = useState<Array<any>>([]);
  const [pepAnswers, setPepAnswers] = useState<{[key: string]: string}>({});
  const [pepQuestionsLoading, setPepQuestionsLoading] =
    useState<boolean>(false);
  const [pepSaving, setPepSaving] = useState<boolean>(false);

  const {t} = useTranslation();

  const politicalOptions = useMemo(
    () => [
      {label: t('Login&Reg.Questions.Option1'), value: 'SAUDI_POLITICIAN'},
      {label: t('Login&Reg.Questions.Option2'), value: 'FOREIGN_POLITICIAN'},
      {label: t('Login&Reg.Questions.Option3'), value: 'RELATED_TO_ONE'},
    ],
    [t]
  );

  const closeAssociateOptions = useMemo(
    () => [
      {label: t('Login&Reg.RelationType.Option1'), value: 'FRIEND'},
      {label: t('Login&Reg.RelationType.Option2'), value: 'DRIVER'},
      {label: t('Login&Reg.RelationType.Option3'), value: 'SECRETARY'},
      {label: t('Login&Reg.RelationType.Option4'), value: 'OTHER'},
    ],
    []
  );

  const isSaudiSelection: boolean =
    pendingPoliticalRelationType === 'SAUDI_POLITICIAN';
  const isForeignSelection: boolean =
    pendingPoliticalRelationType === 'FOREIGN_POLITICIAN';
  const isRelatedSelection: boolean =
    pendingPoliticalRelationType === 'RELATED_TO_ONE';
  const isCloseAssociateSelected: boolean =
    relationshipType === 'CLOSE_ASSOCIATE';

  const pepQuestionsCompleted: boolean = useMemo(() => {
    if (!pepQuestions || pepQuestions.length === 0) {
      return true;
    }
    return pepQuestions.every((item) => !!pepAnswers[item.questionId]);
  }, [pepQuestions, pepAnswers]);

  const isPositionRequired: boolean = isSaudiSelection || isForeignSelection;
  const isPositionValid: boolean = pepPosition.trim().length > 0;
  const canShowQuestions: boolean =
    isPositionRequired ||
    (isRelatedSelection &&
      (relationshipType === 'FAMILY_MEMBER' ||
        relationshipType === 'CLOSE_ASSOCIATE'));

  const pepTypeForQuestions: number | null = useMemo(() => {
    if (isSaudiSelection) {
      return 100;
    }
    if (isForeignSelection) {
      return 200;
    }
    if (isRelatedSelection && relationshipType === 'FAMILY_MEMBER') {
      return 301;
    }
    if (isRelatedSelection && relationshipType === 'CLOSE_ASSOCIATE') {
      return 302;
    }
    return null;
  }, [
    isSaudiSelection,
    isForeignSelection,
    isRelatedSelection,
    relationshipType,
  ]);

  const isPepSaveDisabled: boolean =
    pepSaving ||
    (isPositionRequired && !isPositionValid) ||
    (isRelatedSelection && !relationshipType) ||
    (isRelatedSelection && isCloseAssociateSelected && !closeAssociateType) ||
    (pepTypeForQuestions !== null &&
      (pepQuestionsLoading ||
        pepQuestions.length === 0 ||
        !pepQuestionsCompleted));

  const isPoliticalSelectionRequired: boolean =
    isPepFlowEntitled && isPoliticallyRelated && !politicalRelationType;

  const resetPepFlow = useCallback((): void => {
    setPendingPoliticalRelationType(null);
    setPoliticalRelationType(null);
    setRelationshipType(null);
    setCloseAssociateType(null);
    setPepPosition('');
    setPepAnswers({});
    setPepQuestions([]);
    setPepQuestionsLoading(false);
    setPepSaving(false);
  }, [setPendingPoliticalRelationType, setPoliticalRelationType]);

  const handlePoliticalCancel = useCallback((): void => {
    resetPepFlow();
    onPoliticalCancel();
  }, [onPoliticalCancel, resetPepFlow]);

  const handlePoliticalSave = useCallback(async (): Promise<void> => {
    if (isPepSaveDisabled || !pepTypeForQuestions) return;

    const customerPoiType = Util.Functions.getPoiType(userPoiNumber);
    const poiType =
      {
        NAT: 'National ID',
        IQA: 'Iqama',
        BOR: 'Border ID',
      }[customerPoiType] || '';

    const questionAnswers = pepQuestions.map((item) => ({
      questionId: item.questionId,
      answer: pepAnswers[item.questionId],
    }));

    setPepSaving(true);
    try {
      const response = await API.API_Calls.PepCrm.create({
        customerId: Number(userConsumerId),
        customerType: 1,
        poi: userPoiNumber,
        poiType,
        source,
        position: isPositionRequired ? pepPosition.trim() : '',
        questionAnswers,
        pepType: pepTypeForQuestions,
        requestId: String(uuid.v4()),
        sessionLanguage: i18n.language === 'ar' ? 'AR' : 'EN',
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      onPoliticalSave();
    } catch (error) {
      dispatch(
        SetToast(
          API.getErrorMessage(error?.errorCode) ||
            'Something went wrong. Please try again later.',
          'danger'
        )
      );
    } finally {
      setPepSaving(false);
    }
  }, [
    isPepSaveDisabled,
    pepTypeForQuestions,
    userPoiNumber,
    userConsumerId,
    pepQuestions,
    pepAnswers,
    isPositionRequired,
    pepPosition,
    i18n.language,
    dispatch,
    onPoliticalSave,
  ]);

  const onPrimaryChange = useCallback(
    (value: string) => {
      setPendingPoliticalRelationType(value);
      setPepAnswers({});
      setPepPosition('');
      setPepQuestions([]);
      if (value !== 'RELATED_TO_ONE') {
        setRelationshipType(null);
        setCloseAssociateType(null);
      }
    },
    [setPendingPoliticalRelationType]
  );

  const onRelationshipChange = useCallback((value: string) => {
    setRelationshipType(value);
    setPepAnswers({});
    setPepQuestions([]);
    if (value !== 'CLOSE_ASSOCIATE') {
      setCloseAssociateType(null);
    }
  }, []);

  const onCloseAssociateChange = useCallback((value: string) => {
    setCloseAssociateType(value);
    setPepAnswers({});
  }, []);

  const onAnswerQuestion = useCallback((questionId: string, answer: string) => {
    setPepAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  useEffect(() => {
    if (!isPoliticallyRelated) {
      resetPepFlow();
    }
  }, [isPoliticallyRelated, resetPepFlow]);

  useEffect(() => {
    const fetchQuestions = async (): Promise<void> => {
      if (!pepTypeForQuestions) {
        setPepQuestions([]);
        return;
      }

      setPepQuestionsLoading(true);
      try {
        const response = await API.API_Calls.PepCrm.getQuestionnaires({
          pepType: pepTypeForQuestions,
          requestId: String(uuid.v4()),
          sessionLanguage: i18n.language === 'ar' ? 'AR' : 'EN',
        });

        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setPepQuestions([]);
          return;
        }

        const items =
          response?.body?.items || response?.body?.questionnaires || [];
        const activeItems = items.filter(
          (item) => !item.status || item.status === 'Active'
        );
        setPepQuestions(activeItems);
        setPepAnswers({});
      } catch (error) {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        setPepQuestions([]);
      } finally {
        setPepQuestionsLoading(false);
      }
    };

    fetchQuestions();
  }, [pepTypeForQuestions, dispatch]);

  return {
    isPoliticallyRelated,
    politicalRelationType,
    pendingPoliticalRelationType,
    showPoliticalModal,
    onPoliticalToggle,
    handlePoliticalCancel,
    handlePoliticalSave,
    isPoliticalSelectionRequired,
    isPepSaveDisabled,
    pepSaving,
    pepQuestions,
    pepQuestionsLoading,
    pepAnswers,
    pepPosition,
    relationshipType,
    closeAssociateType,
    isSaudiSelection,
    isForeignSelection,
    isRelatedSelection,
    isCloseAssociateSelected,
    canShowQuestions,
    politicalOptions,
    closeAssociateOptions,
    onPrimaryChange,
    onRelationshipChange,
    onCloseAssociateChange,
    onAnswerQuestion,
    setPepPosition,
  };
};

export default usePepFlow;
