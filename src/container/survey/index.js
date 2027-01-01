//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useState} from 'react';
import {SurveyStatus, SurveyTemplate} from '../../api/survey.types';
import type {SurveyAnswer} from '../../api/survey.types';
import ModalHeader from '../../components/modalHeader';
import {useNavigation} from '@react-navigation/native';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {QuestionOne} from './modalSteps/questionOne';
import {QuestionTwo} from './modalSteps/questionTwo';
import {QuestionThree} from './modalSteps/questionThree';
import {modal} from './style';
import {useSurveySaveAnswer} from './hooks/useSurveySaveAnswer';
import {Loader} from '../../components/Loader';
import {Success} from './modalSteps/success';
import {QuestionFour} from './modalSteps/questionFour';
import {useStyle} from 'src/Theme/useStyle';

export type SurveyContextDataType = {
  answer2Other?: string,
} & SurveyAnswer;

export type SurveyModalContextType = {
  setActiveStep: () => {},
  close: () => {},
  updateContextData: () => {},
  surveyData: SurveyContextDataType,
  skipSurvey: () => {},
  saveSurvey: () => {},
};

export const ModalSteps = {
  QuestionOne: 0,
  QuestionTwo: 1,
  QuestionThree: 2,
  QuestionFour: 3,
  Success: 4,
};

export const Survey = ({route}) => {
  const modalStyle = useStyle(modal);
  const defaultContext: SurveyContextDataType = {
    templateId: route.params?.templateId ?? SurveyTemplate.NPS_MONTHLY,
    surveyStatus: SurveyStatus.UNANSWERED,
    recordId: route.params?.recordId ?? undefined,
    answer1: undefined,
    answer2: undefined,
    answer2Other: undefined,
    answer3: undefined,
    answer4: undefined,
  };

  const [contextData, setContextData] = useState(defaultContext);
  const [activeStep, setActiveStep] = React.useState(ModalSteps.QuestionOne);
  const navigation = useNavigation();
  const closeAction = React.useRef(null);

  const {saveAnswerLoading, saveAnswer} = useSurveySaveAnswer();

  const closeModel = (step) => {
    closeAction.current = 'close';
    navigation.goBack();
  };

  const setStep = (step: number): void => {
    setActiveStep(step);
  };

  const updateContextData = (newInfo) => {
    setContextData({...contextData, ...newInfo});
  };

  const skipSurvey = async (navigateBack = true) => {
    const isSaved = await saveAnswer({
      surveyStatus: SurveyStatus.SKIPPED,
      templateId: contextData.templateId,
      recordId: contextData.recordId,
    });
    closeAction.current = 'skip';
    navigateBack && isSaved && navigation.goBack();
  };

  const saveSurvey = async () => {
    const isSaved = await saveAnswer({
      ...contextData,
      surveyStatus: SurveyStatus.ANSWERED,
    });

    isSaved && setActiveStep(ModalSteps.Success);
  };

  useEffect(() => {
    return () => {
      if (!closeAction.current) {
        skipSurvey(false);
      }
    };
  }, []);

  return (
    <>
      <View
        {...getTestId('View.d4e3f250-b651-4ca4-844e-45c7f58004a1')}
        style={modalStyle.container}>
        <ModalHeader
          {...getTestId('ModalHeader.c6a01b3c-dac9-4703-bcb5-55841276c42e')}
          onClose={closeModel}
        />
        <PageContainer
          {...getTestId('PageContainer.55d4b1a0-c09a-4589-a4d0-14b574fb3c06')}
          withPadding={false}
          withScroll={false}
          withBottomPadding={true}>
          <MultiStepFlow
            {...getTestId('MultiStepFlow.9a25a642-9d65-4ccb-9e4d-e57f12b203e2')}
            activeStep={activeStep}
            states={{
              setActiveStep: setStep,
              close: closeModel,
              updateContextData: updateContextData,
              surveyData: contextData,
              skipSurvey,
              saveSurvey,
            }}>
            <QuestionOne
              {...getTestId('QuestionOne.058e721b-bd6d-4d04-bc81-8dc870ea94ce')}
            />

            <QuestionTwo
              {...getTestId('QuestionTwo.15abf0ae-5dbb-4cc6-a7f9-113795a57c33')}
            />

            <QuestionThree
              {...getTestId(
                'QuestionThree.5d79a4a0-e7d1-4449-8bd1-708f192aec7d'
              )}
            />

            <QuestionFour
              {...getTestId(
                'QuestionFour.4dff7e61-8790-4ea0-8604-fce741f91338'
              )}
            />

            <Success
              {...getTestId('Success.3144aa3f-0783-41a1-b0ff-a3f8e2217546')}
            />
          </MultiStepFlow>

          <Loader
            {...getTestId('Loader.7562da52-11b8-446d-b930-9d1e63ab9409')}
            visible={saveAnswerLoading}
          />
        </PageContainer>
      </View>
    </>
  );
};
