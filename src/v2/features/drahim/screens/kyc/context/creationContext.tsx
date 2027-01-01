import React, { createContext, useContext, useCallback, useMemo, useState } from 'react';
import {
  IDrahimPersonalInformation,
  IDrahimKycAnswers,
  ICreationContextValue,
} from './types';
import type { GetDrahimUserStatusResType } from '../../../api/drahim.types';

const CreationContext = createContext<ICreationContextValue | null>(null);

export const CreationContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [personalInformation, setPersonalInformation] = useState<IDrahimPersonalInformation>({});
  const [kycAnswers, setKycAnswers] = useState<IDrahimKycAnswers>({});
  const [acceptedTermIds, setAcceptedTermIds] = useState<string[]>([]);

  const [userStatus, setUserStatus] = useState<GetDrahimUserStatusResType | null>(null);
  const userStatusLoading = userStatus === null;

  const resetCreationFlow = useCallback(() => {
    setPersonalInformation({});
    setKycAnswers({});
    setAcceptedTermIds([]);
  }, []);

  const setKycSectionAnswers = useCallback(
    (sectionId: string, values: Record<string, any>) => {
      setKycAnswers((prev) => ({ ...prev, [sectionId]: values }));
    },
    []
  );

  const kycQuestionsBySection = useMemo(() => {
    const questions = userStatus?.kycDetails?.kycQuestions ?? [];
    return questions.reduce<Record<string, typeof questions>>((acc, question) => {
      (acc[question.section] ??= []).push(question);
      return acc;
    }, {});
  }, [userStatus]);

  const contextValue = useMemo<ICreationContextValue>(
    () => ({
      personalInformation,
      setPersonalInformation,
      kycAnswers,
      setKycSectionAnswers,
      acceptedTermIds,
      setAcceptedTermIds,
      resetCreationFlow,
      userStatus,
      userStatusLoading,
      setUserStatus,
      kycQuestionsBySection,
    }),
    [
      personalInformation,
      kycAnswers,
      setKycSectionAnswers,
      acceptedTermIds,
      resetCreationFlow,
      userStatus,
      userStatusLoading,
      kycQuestionsBySection,
    ]
  );

  return (
    <CreationContext.Provider value={contextValue}>{children}</CreationContext.Provider>
  );
};

export const useCreationContext = (): ICreationContextValue => {
  const ctx = useContext(CreationContext);
  if (!ctx) {
    throw new Error('useCreationContext must be used within CreationContextProvider');
  }
  return ctx;
};
