import React, {useCallback, useMemo} from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';
import {EddQuestionnaireQuestionType} from '../../api/types.ts';

const AdditionalQuestions = () => {
  const {
    loading,
    saving,
    orderedQuestions,
    responses,
    isFormComplete,
    onSelectAnswer,
    onSubmit,
  } = useController();
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const isSubmitDisabled = useMemo(
    () => !isFormComplete || !orderedQuestions.length,
    [isFormComplete, orderedQuestions.length]
  );

  const renderQuestion = useCallback(
    (question: EddQuestionnaireQuestionType) => {
      const options = (question?.answers || [])
        .filter((answer) => answer?.status !== 'INACTIVE')
        .sort((a, b) => (a?.displayOrder || 0) - (b?.displayOrder || 0))
        .map((answer) => ({
          label: {key: `EDD.${answer?.id}`},
          value: answer?.id,
        }));

      return (
        <View key={question.id} style={viewStyle.questionCard}>
          <Text
            label={{key: `EDD.${question.id}`}}
            textSize="M"
            color={AppStylesV2.content_body}
            style={viewStyle.questionTitle}
          />
          <RadioGroup
            options={options}
            withRadius
            withBorder
            showSelectionBackground
            value={responses[question.id]}
            onValueChange={(value: string) =>
              onSelectAnswer(question.id, value)
            }
          />
        </View>
      );
    },
    [responses, onSelectAnswer]
  );

  const content = useMemo(
    () => orderedQuestions.map(renderQuestion),
    [orderedQuestions, renderQuestion]
  );

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopRegistration.HighRisk.Header'},
        subTitleLabel: {key: 'neopRegistration.HighRisk.Description'},
      }}
      screenLoader={loading}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: onSubmit,
          disabled: isSubmitDisabled,
          loading: saving,
        },
      }}>
      {content}
    </ScreenWithScroll>
  );
};

export default React.memo(AdditionalQuestions);
