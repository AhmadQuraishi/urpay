import {useCallback, useEffect, useMemo, useState, useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import uuid from 'react-native-uuid';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import i18n from 'src/i18next/i18n';
import {
  getPoiNumber,
  getUserConsumerId,
  getUserPoiNumber,
} from 'urpay/redux/redux.selectors';
import {useRoute, useNavigation} from '@react-navigation/native';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import API from 'src/api';

export type PepFlowSource = 'P' | 'R';

export interface PepFlowOption {
  label: LabelTranslationType;
  value: string;
}

export interface PepQuestion {
  questionId: string;
  key: string;
  status?: string;
  [key: string]: any;
}

export interface PepFlowState {
  pendingPoliticalRelationType: string | null | undefined;
  politicalOptions: PepFlowOption[];
  onPrimaryChange: (value: string) => void;
  handleSave: () => Promise<void>;
  handleCancel: () => void;
  isPepSaveDisabled: boolean;
  pepSaving?: boolean;
  isRelatedSelection: boolean;
  relationshipType: string | null;
  onRelationshipChange: (value: string) => void;
  isCloseAssociateSelected: boolean;
  closeAssociateOptions: PepFlowOption[];
  closeAssociateType: string | null;
  onCloseAssociateChange: (value: string) => void;
  isSaudiSelection: boolean;
  isForeignSelection: boolean;
  pepPosition: string;
  setPepPosition: (value: string) => void;
  canShowQuestions: boolean;
  pepQuestionsLoading: boolean;
  pepQuestions: PepQuestion[];
  pepAnswers: {[key: string]: string};
  onAnswerQuestion: (questionId: string, answer: string) => void;
}

const useController = (): PepFlowState => {
  const navigation = useNavigation();
  const isSaved = useRef(false);
  const route = useRoute<any>();
  const dispatch = useDispatch();

  const [pendingPoliticalRelationType, setPendingPoliticalRelationType] =
    useState<string | null>();

  const userConsumerId: string = useSelector(getUserConsumerId);
  const userPoiNumber: string = useSelector(getUserPoiNumber);
  const loginPoiNumber: string = useSelector(getPoiNumber);

  const {source = 'P'} = route.params || {};

  const resolvedConsumerId = userConsumerId;
  const resolvedPoiNumber = userPoiNumber || loginPoiNumber;

  const [pepPosition, setPepPosition] = useState<string>('');
  const [relationshipType, setRelationshipType] = useState<string | null>(null);
  const [closeAssociateType, setCloseAssociateType] = useState<string | null>(
    null
  );
  const [pepQuestions, setPepQuestions] = useState<PepQuestion[]>([]);
  const [pepAnswers, setPepAnswers] = useState<{[key: string]: string}>({});
  const [pepQuestionsLoading, setPepQuestionsLoading] =
    useState<boolean>(false);
  const [pepSaving, setPepSaving] = useState<boolean>(false);

  const politicalOptions = useMemo(
    () => [
      {
        label: {key: 'Login&Reg.Questions.Option1'},
        value: 'SAUDI_POLITICIAN',
      },
      {
        label: {key: 'Login&Reg.Questions.Option2'},
        value: 'FOREIGN_POLITICIAN',
      },
      {
        label: {key: 'Login&Reg.Questions.Option3'},
        value: 'RELATED_TO_ONE',
      },
    ],
    []
  );

  const closeAssociateOptions = useMemo(
    () => [
      {label: {key: 'Login&Reg.RelationType.Option1'}, value: 'FRIEND'},
      {label: {key: 'Login&Reg.RelationType.Option2'}, value: 'DRIVER'},
      {label: {key: 'Login&Reg.RelationType.Option3'}, value: 'SECRETARY'},
      {label: {key: 'Login&Reg.RelationType.Option4'}, value: 'OTHER'},
    ],
    []
  );

  const isSaudiSelection = pendingPoliticalRelationType === 'SAUDI_POLITICIAN';
  const isForeignSelection =
    pendingPoliticalRelationType === 'FOREIGN_POLITICIAN';
  const isRelatedSelection = pendingPoliticalRelationType === 'RELATED_TO_ONE';
  const isCloseAssociateSelected = relationshipType === 'CLOSE_ASSOCIATE';

  const pepQuestionsCompleted = useMemo(() => {
    if (!pepQuestions || pepQuestions.length === 0) {
      return true;
    }

    return pepQuestions.every((item) => !!pepAnswers[item.questionId]);
  }, [pepQuestions, pepAnswers]);

  const isPositionRequired = isSaudiSelection || isForeignSelection;
  const isPositionValid = pepPosition.trim().length > 0;
  const canShowQuestions =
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

  const isPepSaveDisabled =
    !pendingPoliticalRelationType ||
    pepSaving ||
    (isPositionRequired && !isPositionValid) ||
    (isRelatedSelection && !relationshipType) ||
    (isRelatedSelection && isCloseAssociateSelected && !closeAssociateType) ||
    (pepTypeForQuestions !== null &&
      (pepQuestionsLoading ||
        pepQuestions.length === 0 ||
        !pepQuestionsCompleted));

  const handleSave = useCallback(async () => {
    if (isPepSaveDisabled || !pepTypeForQuestions) {
      return;
    }

    const customerPoiType = Util.Functions.getPoiType(resolvedPoiNumber);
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
      const response = await API.API_Calls.PepCrmV2.create({
        customerId: Number(resolvedConsumerId),
        customerType: 1,
        poi: resolvedPoiNumber,
        poiType,
        source,
        position: isPositionRequired ? pepPosition.trim() : '',
        questionAnswers,
        pepType: pepTypeForQuestions,
        requestId: String(uuid.v4()),
        sessionLanguage: i18n.language === 'ar' ? 'AR' : 'EN',
      });

      if (response.withError) {
        throw response;
      }

      isSaved.current = true;
      navigation.goBack();
      route.params?.onSuccess?.();
    } catch (error: any) {
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
      );
    } finally {
      setPepSaving(false);
    }
  }, [
    dispatch,
    isPepSaveDisabled,
    pepTypeForQuestions,
    resolvedPoiNumber,
    resolvedConsumerId,
    pepQuestions,
    pepAnswers,
    source,
    isPositionRequired,
    pepPosition,
    navigation,
    route.params,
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
    const fetchQuestions = async (): Promise<void> => {
      if (!pepTypeForQuestions) {
        setPepQuestions([]);
        return;
      }

      setPepQuestionsLoading(true);
      try {
        const response = await API.API_Calls.PepCrmV2.getQuestionnaires({
          pepType: pepTypeForQuestions,
          requestId: String(uuid.v4()),
          sessionLanguage: i18n.language === 'ar' ? 'AR' : 'EN',
        });

        if (response.withError) {
          throw response;
        }

        const items =
          response?.body?.items || response?.body?.questionnaires || [];
        const activeItems = items.filter(
          (item: PepQuestion) => !item.status || item.status === 'Active'
        );
        setPepQuestions(activeItems);
        setPepAnswers({});
      } catch (error: any) {
        dispatch(
          SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
        );
        setPepQuestions([]);
      } finally {
        setPepQuestionsLoading(false);
      }
    };

    fetchQuestions();
  }, [pepTypeForQuestions, dispatch]);

  const handleCancel = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      if (!isSaved.current) {
        route.params?.onCancel?.();
      }
    });
    return unsubscribe;
  }, [navigation, route.params]);

  return {
    pendingPoliticalRelationType,
    politicalOptions,
    onPrimaryChange,
    handleSave,
    handleCancel,
    isPepSaveDisabled,
    pepSaving,
    isRelatedSelection,
    relationshipType,
    onRelationshipChange,
    isCloseAssociateSelected,
    closeAssociateOptions,
    closeAssociateType,
    onCloseAssociateChange,
    isSaudiSelection,
    isForeignSelection,
    pepPosition,
    setPepPosition,
    canShowQuestions,
    pepQuestionsLoading,
    pepQuestions,
    pepAnswers,
    onAnswerQuestion,
  };
};

export default useController;
