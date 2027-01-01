// @flow

import type {Node} from 'react';

import React from 'react';
import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/components/TextV2/TextV2';
import InputField from 'src/components/InputFieldsV2/textInput';
import {RadioButton} from 'src/components/InputFieldsV2';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import FullScreenOptionsModal from 'src/components/FullScreenOptionsModal';
import languageUtil from 'src/util/languageUtil';

type OptionType = {
  label: string,
  value: string,
};

type PepFlowState = {
  showPoliticalModal: boolean,
  pendingPoliticalRelationType: string | null,
  politicalOptions: Array<OptionType>,
  onPrimaryChange: (value: string) => void,
  handlePoliticalCancel: () => void,
  handlePoliticalSave: () => void,
  isPepSaveDisabled: boolean,
  pepSaving?: boolean,
  isRelatedSelection: boolean,
  relationshipType: ?string,
  onRelationshipChange: (value: string) => void,
  isCloseAssociateSelected: boolean,
  closeAssociateOptions: Array<OptionType>,
  closeAssociateType: ?string,
  onCloseAssociateChange: (value: string) => void,
  isSaudiSelection: boolean,
  isForeignSelection: boolean,
  pepPosition: string,
  setPepPosition: (value: string) => void,
  canShowQuestions: boolean,
  pepQuestionsLoading: boolean,
  pepQuestions: Array<any>,
  pepAnswers: {[key: string]: string},
  onAnswerQuestion: (questionId: string, answer: string) => void,
};

type Props = {
  flow: PepFlowState,
  infoText?: string,
};

const PepFlowSheet = (props: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(createStyles);
  const {t} = useTranslation();
  const flow = props.flow;

  return (
    <FullScreenOptionsModal
      visible={flow.showPoliticalModal}
      title={t('Login&Reg.Questions.Section1')}
      options={flow.politicalOptions}
      selectedValue={flow.pendingPoliticalRelationType}
      onSelect={flow.onPrimaryChange}
      onCancel={flow.handlePoliticalCancel}
      onSave={flow.handlePoliticalSave}
      saveDisabled={
        !flow.pendingPoliticalRelationType || flow.isPepSaveDisabled
      }
      saveLoading={flow.pepSaving}
      infoText={props.infoText || t('Login&Reg.Foreign.Hint')}
      showOptions={false}
      showFooter={false}
      scrollEnabled={false}>
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <RadioButton
          options={flow.politicalOptions}
          value={flow.pendingPoliticalRelationType}
          onChange={flow.onPrimaryChange}
          withShadow={false}
          color={AppStylesV2.secondary_yellow}
          style={styles.options}
        />
        {flow.isRelatedSelection ? (
          <View style={styles.relationshipSection}>
            <Text
              size="14"
              weight="regular"
              color={AppStylesV2.content_heading}
              style={styles.relationshipLabel}>
              {t('Login&Reg.RelationType.Section')}
            </Text>
            <View style={styles.relationshipChips}>
              {[
                {label: t('FamilyMember.Tab'), value: 'FAMILY_MEMBER'},
                {label: t('CloseAssociate.Tab'), value: 'CLOSE_ASSOCIATE'},
              ].map((item) => {
                const isSelected = flow.relationshipType === item.value;
                return (
                  <TouchableOpacity
                    key={item.value}
                    style={[
                      styles.relationshipChip,
                      isSelected && styles.relationshipChipSelected,
                    ]}
                    onPress={() => flow.onRelationshipChange(item.value)}>
                    <Text
                      size="12"
                      weight="regular"
                      color={
                        isSelected
                          ? AppStylesV2.content_inverted
                          : AppStylesV2.content_action
                      }>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ) : null}
        {flow.isRelatedSelection && flow.isCloseAssociateSelected ? (
          <View style={styles.relationshipSection}>
            <Text
              size="14"
              weight="regular"
              color={AppStylesV2.content_heading}
              style={styles.relationshipLabel}>
              {t('Login&Reg.RelationType.Section2')}
            </Text>
            <RadioButton
              options={flow.closeAssociateOptions}
              value={flow.closeAssociateType}
              onChange={flow.onCloseAssociateChange}
              withShadow={false}
              color={AppStylesV2.secondary_yellow}
              style={styles.closeAssociateOptions}
            />
          </View>
        ) : null}
        {flow.isSaudiSelection || flow.isForeignSelection ? (
          <View style={styles.pepSection}>
            <Text
              size="14"
              weight="bold"
              color={AppStylesV2.content_heading}
              style={styles.pepSectionTitle}>
              {t('Login&Reg.Questions.Section2')}
            </Text>
            <InputField
              name={'pepPosition'}
              label={t('Login&Reg.Questions.Placeholder')}
              placeholder={t('Login&Reg.Questions.Placeholder')}
              style={styles.pepPositionInput}
              value={flow.pepPosition}
              onChange={(value) => flow.setPepPosition(value)}
              returnKeyType={'done'}
            />
          </View>
        ) : null}
        {flow.canShowQuestions ? (
          <View style={styles.pepSection}>
            <Text
              size="14"
              weight="bold"
              color={AppStylesV2.content_heading}
              style={styles.pepSectionTitle}>
              {t('Login&Reg.Questions.Section3')}
            </Text>
            {flow.pepQuestionsLoading ? (
              <View style={styles.questionsLoading}>
                <ActivityIndicator size="small" />
              </View>
            ) : null}
            {flow.pepQuestions?.map((item, index) => (
              <View
                key={`${item.questionId}-${index}`}
                style={styles.pepQuestionItem}>
                <Text size="14" weight="light" style={styles.pepQuestionText}>
                  {t(item.key)}
                </Text>
                <View style={styles.pepQuestionOptions}>
                  {[
                    {label: t('general.yes'), value: 'Yes'},
                    {label: t('general.no'), value: 'No'},
                  ].map((option) => {
                    const selected =
                      flow.pepAnswers?.[item.questionId] === option.value;
                    return (
                      <TouchableOpacity
                        key={`${item.questionId}-${option.value}`}
                        style={[
                          styles.pepQuestionOption,
                          !selected && styles.notSelected,
                        ]}
                        onPress={() =>
                          flow.onAnswerQuestion(item.questionId, option.value)
                        }>
                        <Text
                          size="12"
                          style={[
                            styles.pepOptionLabel,
                            !selected && styles.pepOptionLabelDark,
                          ]}>
                          {option.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </FullScreenOptionsModal>
  );
};

const createStyles = (AppStylesV2) =>
  StyleSheet.create({
    pepSection: {
      marginTop: 12,
    },
    scrollArea: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 24,
    },
    options: {
      marginBottom: 10,
    },
    relationshipSection: {
      marginTop: 4,
      marginBottom: 12,
    },
    relationshipLabel: {
      marginBottom: 8,
    },
    relationshipChips: {
      flexDirection: 'row',
      gap: 12,
      flexWrap: 'wrap',
    },
    relationshipChip: {
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 20,
      backgroundColor: AppStylesV2.background_light,
    },
    relationshipChipSelected: {
      backgroundColor: AppStylesV2.content_action,
    },
    closeAssociateOptions: {
      marginTop: 4,
    },
    pepSectionTitle: {
      marginBottom: 8,
    },
    pepPositionInput: {
      marginBottom: 16,
    },
    pepQuestionItem: {
      marginBottom: 14,
      paddingVertical: 14,
    },
    pepQuestionText: {
      marginBottom: 12,
      color: AppStylesV2.content_heading,
    },
    questionsLoading: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10,
    },
    pepQuestionOptions: {
      flexDirection: 'row',
      gap: 16,
    },
    notSelected: {
      backgroundColor: AppStylesV2.content_inverted,
    },
    pepQuestionOption: {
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
    pepOptionLabel: {
      color: AppStylesV2.content_inverted,
    },
    pepOptionLabelDark: {
      color: AppStylesV2.content_action,
    },
    footer: {
      marginTop: 8,
      paddingBottom: 16,
    },
    footerSpacer: {
      height: 12,
    },
  });

export default PepFlowSheet;
