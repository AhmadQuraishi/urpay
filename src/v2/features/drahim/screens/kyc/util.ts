import * as Yup from 'yup';
import type { ExecuteDrahimRegistrationReqType, GetDrahimUserStatusResType } from '../../api/drahim.types';
import type { IDrahimKycAnswers, IDrahimPersonalInformation } from './context/types';
import { KYC_ANSWER_TYPES } from '../../api/constants';

export type KycQuestion = GetDrahimUserStatusResType['kycDetails']['kycQuestions'][number];

export { KYC_ANSWER_TYPES };

export const withRequiredMarker = (label: string, isRequired?: boolean): string =>
  isRequired ? `${label} *` : label;

export type KycVisibleItem =
  | { type: 'question'; question: KycQuestion }
  | { type: 'group'; id: string; titleEn: string; titleAr: string; questions: KycQuestion[] };

// Uses the selected option's requiredQuestionsIds only, not a union across
// all options — different options can unlock different questions.
const getTriggeredIdsForAnswer = (
  question: KycQuestion,
  values: Record<string, any>
): { id: string; isMultiple: boolean }[] => {
  const answer = values[question.id];
  if (answer == null || answer === '') {
    return [];
  }
  const options = question.options ?? [];
  const selectedOptions =
    question.answerType === KYC_ANSWER_TYPES.MULTI_SELECTION
      ? options.filter((option) => (Array.isArray(answer) ? answer : []).includes(option.id))
      : options.filter((option) => option.id === answer);

  return selectedOptions.flatMap((option) =>
    (option.requiredQuestionsIds ?? []).map((id) => ({
      id,
      isMultiple: option.extendedFlowEntryType === 'MULTIPLE',
    }))
  );
};

const revealTriggered = (
  question: KycQuestion,
  questionsById: Map<string, KycQuestion>,
  values: Record<string, any>,
  visited: Set<string>
): KycVisibleItem[] => {
  const currentBaseId = question.id.startsWith('0_') ? question.id.slice(2) : question.id;
  const inPrefixedBranch = question.id !== currentBaseId;
  const triggered = getTriggeredIdsForAnswer(question, values).filter(
    ({ id }) => id !== currentBaseId && !visited.has(id)
  );
  const childQuestions = triggered
    .map(({ id, isMultiple }) => {
      const base = questionsById.get(id);
      return base && (isMultiple || inPrefixedBranch) ? { ...base, id: `0_${base.id}` } : base;
    })
    .filter((child): child is KycQuestion => Boolean(child));

  if (!childQuestions.length) {
    return [];
  }
  triggered.forEach(({ id }) => visited.add(id));
  return buildVisibleItems(childQuestions, questionsById, values, visited);
};

const buildVisibleItems = (
  orderedQuestions: KycQuestion[],
  questionsById: Map<string, KycQuestion>,
  values: Record<string, any>,
  visited: Set<string>
): KycVisibleItem[] => {
  const items: KycVisibleItem[] = [];
  const emittedGroupIds = new Set<string>();

  for (let i = 0; i < orderedQuestions.length; i += 1) {
    const question = orderedQuestions[i];
    const groupId = question.group?.id;

    if (groupId) {
      if (emittedGroupIds.has(groupId)) {
        continue;
      }
      emittedGroupIds.add(groupId);
      const clustered = orderedQuestions.filter((candidate) => candidate.group?.id === groupId);
      items.push({
        type: 'group',
        id: groupId,
        titleEn: question.group!.titleEn,
        titleAr: question.group!.titleAr,
        questions: clustered,
      });
      clustered.forEach((clusteredQuestion) => {
        items.push(...revealTriggered(clusteredQuestion, questionsById, values, visited));
      });
    } else {
      items.push({ type: 'question', question });
      items.push(...revealTriggered(question, questionsById, values, visited));
    }
  }

  return items;
};

// A triggered reveal builds its own group cluster starting fresh, so a chain
// of same-group triggers (e.g. country -> TIN status -> TIN number) comes
// back as consecutive same-id group items — merge those into one heading.
const mergeAdjacentGroups = (items: KycVisibleItem[]): KycVisibleItem[] => {
  const merged: KycVisibleItem[] = [];
  items.forEach((item) => {
    const previous = merged[merged.length - 1];
    if (item.type === 'group' && previous?.type === 'group' && previous.id === item.id) {
      previous.questions = [...previous.questions, ...item.questions];
      return;
    }
    merged.push(item);
  });
  return merged;
};

// Recompute on every render with live Formik values — nothing is cached.
export const getVisibleKycItems = (
  sectionQuestions: KycQuestion[],
  allQuestions: KycQuestion[],
  values: Record<string, any>
): KycVisibleItem[] => {
  const questionsById = new Map(allQuestions.map((question) => [question.id, question]));
  const startQuestions = sectionQuestions.filter((question) => !question.isConditionalQuestion);
  const visited = new Set(startQuestions.map((question) => question.id));

  return mergeAdjacentGroups(buildVisibleItems(startQuestions, questionsById, values, visited));
};

const getKycFieldSchema = (question: KycQuestion, t: (key: string) => string): Yup.Schema<any> => {
  if (question.answerType === KYC_ANSWER_TYPES.MULTI_SELECTION) {
    const schema = Yup.array();
    return question.isRequired
      ? schema.min(1, t('general.messages.1'))
      : schema;
  }

  let schema = Yup.string();
  if (question.regex) {
    try {
      const compiledRegex = new RegExp(question.regex);
      schema = schema.matches(compiledRegex, {
        message: t('neopWallet&Vas.DarahimInfo.Error'),
        excludeEmptyString: true,
      });
    } catch {
      console.warn('DrahimKycInvalidRegex', question.id, question.titleEn, question.regex);
      return schema.nullable();
    }
  }
  return question.isRequired ? schema.required(t('general.messages.1')) : schema.nullable();
};

export const getKycValidationSchema = (
  sectionQuestions: KycQuestion[],
  allQuestions: KycQuestion[],
  t: (key: string) => string
): Yup.AnySchema =>
  Yup.lazy((values: Record<string, any>) => {
    const visibleQuestions = getVisibleKycItems(sectionQuestions, allQuestions, values ?? {}).flatMap(
      (item) => (item.type === 'group' ? item.questions : [item.question])
    );
    const shape = Object.fromEntries(
      visibleQuestions.map((question) => [question.id, getKycFieldSchema(question, t)])
    );
    return Yup.object().shape(shape);
  }) as unknown as Yup.AnySchema;

export const buildExecuteRegistrationRequest = (
  personalInformation: IDrahimPersonalInformation,
  kycAnswers: IDrahimKycAnswers,
  userStatusResponse: GetDrahimUserStatusResType | null,
  acceptedTermIds: string[]
): ExecuteDrahimRegistrationReqType => {
  try {
    const { consumerDetails } = userStatusResponse!;

    const buildDynamicAnswers = (): ExecuteDrahimRegistrationReqType['questionnaire']['dynamicAnswers'] =>
      Object.values(kycAnswers).flatMap((sectionAnswers) =>
        Object.entries(sectionAnswers)
          .filter(([, value]) => value != null && value !== '' && !(Array.isArray(value) && value.length === 0))
          .map(([questionId, value]) => ({
            questionId: questionId.startsWith('0_') ? `0.${questionId.slice(2)}` : questionId,
            values: Array.isArray(value) ? value : [value],
          }))
      );

    const request: ExecuteDrahimRegistrationReqType = {
      govData: {
        firstNameEn: personalInformation.firstNameEn,
        secondNameEn: personalInformation.secondNameEn,
        thirdNameEn: personalInformation.thirdNameEn,
        lastNameEn: personalInformation.lastNameEn,
        firstNameAr: personalInformation.firstNameAr,
        secondNameAr: personalInformation.secondNameAr,
        thirdNameAr: personalInformation.thirdNameAr,
        lastNameAr: personalInformation.lastNameAr,
        placeOfBirth: personalInformation.placeOfBirth,
        dateOfBirth: personalInformation.dateOfBirth,
        nationalityIsoCode: personalInformation.nationality,
        personalIdExpiryDate: personalInformation.idExpiryDate,
        gender: consumerDetails.gender === 'FEMALE' ? 'F' : 'M',
        identifierType: 'GOVERNMENT_ID',
        status: 'ACTIVE',
        personalId: consumerDetails.poiDetails?.poi?.poiNumber ?? '',
        phone: consumerDetails.mobileNumber ?? '',
      },
      questionnaire: {
        acceptedTermIds,
        dynamicAnswers: buildDynamicAnswers(),
      },
    };

    return request;
  } catch (error) {
    throw error;
  }
};
