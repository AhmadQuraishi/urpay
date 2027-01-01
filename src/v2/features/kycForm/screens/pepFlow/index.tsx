import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import InputField from 'src/v2/components/atoms/inputField';
import Loader from 'src/v2/components/atoms/loader';
import DropDownListField, {
  IDropDownOption,
} from 'src/v2/components/organisms/form/dropDownListField';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useController from './controller';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

const PEPFlowScreen: React.FC = () => {
  const {AppStylesV2} = useTheme();
  const viewStyles = useStyle(styles);
  const controller = useController();

  const questionAnswerOptions: IDropDownOption[] = useMemo(
    () => [
      {label: {key: 'general.yes'}, value: 'Yes'},
      {label: {key: 'general.no'}, value: 'No'},
    ],
    []
  );

  const politicalFooterDisclaimer = useMemo(
    () => (
      <View style={{marginHorizontal: AppStylesV2.page_padding}}>
        <Disclaimer
          message={'Login&Reg.Foreign.Hint'}
          type="general"
          showCloseButton={false}
        />
      </View>
    ),
    [AppStylesV2]
  );

  const footerProps = useMemo(
    () => ({
      horizontal: true,
      primaryButton: {
        label: {key: 'general.save'},
        onPress: controller.handleSave,
        loading: controller.pepSaving,
        disabled: controller.isPepSaveDisabled,
      },
      secondaryButton: {
        label: {key: 'general.cancel'},
        onPress: controller.handleCancel,
      },
    }),
    [
      controller.handleSave,
      controller.handleCancel,
      controller.pepSaving,
      controller.isPepSaveDisabled,
    ]
  );

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopRegistration.Info.Title'},
        subTitleLabel: {key: 'neopRegistration.Info.Description'},
        closeIndicator: 'POP',
      }}
      footerProps={footerProps}>
      <DropDownListField
        label={{key: 'neopRegistration.PoliticType.Placeholder'}}
        modalSubtitle={{key: 'Login&Reg.Questions.Section1'}}
        modalTitle={{key: 'neopRegistration.PoliticType.Placeholder'}}
        options={controller.politicalOptions}
        selectedValue={controller.pendingPoliticalRelationType || ''}
        onValueChange={controller.onPrimaryChange}
        valueKey="value"
        footerChildren={politicalFooterDisclaimer}
      />

      {controller.isRelatedSelection ? (
        <>
          <PageSpace size={8} />
          <DropDownListField
            modalTitle={{key: 'neopRegistration.Relation.Header'}}
            modalSubtitle={{key: 'Login&Reg.Questions.Section1'}}
            label={{key: 'neopRegistration.Relation.Header'}}
            options={[
              {label: {key: 'FamilyMember.Tab'}, value: 'FAMILY_MEMBER'},
              {
                label: {key: 'CloseAssociate.Tab'},
                value: 'CLOSE_ASSOCIATE',
              },
            ]}
            selectedValue={controller.relationshipType || ''}
            onValueChange={controller.onRelationshipChange}
            valueKey="value"
          />
        </>
      ) : null}

      {controller.isRelatedSelection && controller.isCloseAssociateSelected ? (
        <>
          <PageSpace size={8} />
          <DropDownListField
            modalTitle={{key: 'neopRegistration.Associate.Header'}}
            label={{key: 'neopRegistration.Associate.Header'}}
            modalSubtitle={{key: 'Login&Reg.Questions.Section1'}}
            options={controller.closeAssociateOptions}
            selectedValue={controller.closeAssociateType || ''}
            onValueChange={controller.onCloseAssociateChange}
            valueKey="value"
          />
        </>
      ) : null}

      {(controller.isSaudiSelection || controller.isForeignSelection) && (
        <>
          <PageSpace size={8} />
          <InputField
            placeholder={{key: 'neopRegistration.RelatedQs.Placeholder'}}
            value={controller.pepPosition}
            onTextChange={controller.setPepPosition}
          />
        </>
      )}

      {controller.canShowQuestions ? (
        <View style={viewStyles.section}>
          <PageSpace size={8} />
          <Text
            label={{key: 'Login&Reg.Questions.Section3'}}
            textSize="M"
            weight="bold"
            color={AppStylesV2.content_heading}
            style={viewStyles.sectionLabel}
          />
          {controller.pepQuestionsLoading ? (
            <View style={viewStyles.loadingRow}>
              <Loader size="medium" />
            </View>
          ) : null}

          {controller.pepQuestions.map((item, index) => {
            const selectedValue = controller.pepAnswers?.[item.questionId];

            return (
              <View
                key={'${item.questionId}-${index}'}
                style={viewStyles.questionItem}>
                <Text
                  label={{key: item.key}}
                  textSize="S"
                  weight="light"
                  color={AppStylesV2.content_heading}
                  style={viewStyles.questionText}
                />
                <View style={viewStyles.questionOptions}>
                  {questionAnswerOptions.map((option) => {
                    const selected = selectedValue === option.value;

                    return (
                      <TouchableOpacity
                        key={'${item.questionId}-${option.value}'}
                        style={[
                          viewStyles.questionOption,
                          !selected && viewStyles.notSelected,
                        ]}
                        onPress={() =>
                          controller.onAnswerQuestion(
                            item.questionId,
                            option.value
                          )
                        }>
                        <Text
                          label={option.label}
                          textSize="XS"
                          color={
                            selected
                              ? AppStylesV2.content_inverted
                              : AppStylesV2.content_body
                          }
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </View>
      ) : null}
    </ScreenWithScroll>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    section: {
      gap: 12,
    },
    sectionLabel: {
      marginBottom: 4,
    },
    loadingRow: {
      paddingVertical: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    questionItem: {
      gap: 10,
      marginBottom: 12,
    },
    questionText: {
      marginBottom: 2,
    },
    questionOptions: {
      flexDirection: 'row',
      gap: 16,
    },
    questionOption: {
      backgroundColor: AppStylesV2.content_action,
      borderRadius: 32,
      paddingVertical: 12,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    notSelected: {
      backgroundColor: AppStylesV2.background_light,
    },
  });

export default React.memo(PEPFlowScreen);
