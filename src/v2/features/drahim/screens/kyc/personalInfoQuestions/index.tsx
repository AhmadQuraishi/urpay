import React from 'react';
import { Field, FieldProps } from 'formik';
import { useStyle } from 'src/Theme/useStyle';
import languageUtil from 'urpay/utils/languageUtil';
import ScreenWithFormik from '../../../../../components/templates/screens/screenWithFormik';
import View from '../../../../../components/atoms/view';
import Title from '../../../../../components/atoms/title';
import SubTitle from '../../../../../components/atoms/subTitle';
import InputField from '../../../../../components/atoms/inputField';
import DropDownListField from '../../../../../components/organisms/form/dropDownListField';
import { RadioGroup, RadioOption } from '../../../../../components/organisms/radioGroup';
import CheckBoxCellGroup, { CheckItem } from '../../../../../components/organisms/checkBoxCellGroup';
import usePersonalInfoQuestionsController from './controller';
import { KycQuestion, KycVisibleItem, getVisibleKycItems, KYC_ANSWER_TYPES, withRequiredMarker } from '../util';
import { TOTAL_STEPS, KYC_STEP } from '../constants';
import styles from './styles';

// RadioGroup/CheckBoxCellGroup have no field/form-shaped props of their own
// (no direct-Formik-Field precedent exists anywhere in the app) — these
// adapt them to Formik's Field convention, same idea as DatePickerField.
const RadioGroupField: React.FC<FieldProps<string> & { options: RadioOption[] }> = ({
  field: { name, value },
  form: { setFieldValue, setFieldTouched },
  options,
}) => (
  <RadioGroup
    options={options}
    withRadius
    withBorder
    showSelectionBackground
    value={value}
    onValueChange={(selected) => {
      setFieldValue(name, selected);
      setFieldTouched(name, true, true);
    }}
  />
);

const CheckboxGroupField: React.FC<FieldProps<string[]> & { options: CheckItem[] }> = ({
  field: { name, value },
  form: { setFieldValue, setFieldTouched },
  options,
}) => (
  <CheckBoxCellGroup
    data={options}
    initialSelected={options.filter((option) => (value ?? []).includes(option.id))}
    onSelectionChange={(selected) => {
      setFieldValue(
        name,
        selected.map((item) => item.id)
      );
      setFieldTouched(name, true, true);
    }}
  />
);

const DrahimPersonalInfoQuestions: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { fieldsLoading, sectionQuestions, allQuestions, initialValues, personalInfoDefaults, validationSchema, onSubmit } =
    usePersonalInfoQuestionsController();

  const renderQuestion = (question: KycQuestion) => {
    const label = withRequiredMarker(
      languageUtil.translate({ en: question.titleEn, ar: question.titleAr }),
      question.isRequired
    );
    const helpText = question.subTitleEn
      ? languageUtil.translate({ en: question.subTitleEn, ar: question.subTitleAr })
      : undefined;
    const options = (question.options ?? []).map((option) => ({
      label: languageUtil.translate({ en: option.valueEn, ar: option.valueAr }),
      value: option.id,
    }));

    if (question.answerType === KYC_ANSWER_TYPES.DROPDOWN) {
      return (
        <Field
          key={question.id}
          name={question.id}
          label={label}
          placeholder={label}
          inputHintKey={helpText}
          component={DropDownListField}
          options={options}
          valueKey="value"
          searchable
        />
      );
    }

    if (question.answerType === KYC_ANSWER_TYPES.SINGLE_SELECTION || question.answerType === KYC_ANSWER_TYPES.MULTI_SELECTION) {
      return (
        <View key={question.id} style={viewStyle.optionField}>
          <Title label={label} textSize="M" />
          {helpText && <SubTitle label={helpText} />}
          {question.answerType === KYC_ANSWER_TYPES.SINGLE_SELECTION ? (
            <Field name={question.id} component={RadioGroupField} options={options} />
          ) : (
            <Field
              name={question.id}
              component={CheckboxGroupField}
              options={options.map((option) => ({ id: option.value, label: option.label }))}
            />
          )}
        </View>
      );
    }

    return (
      <Field
        key={question.id}
        name={question.id}
        label={label}
        placeholder={label}
        inputHintKey={helpText}
        component={InputField}
        disabled={question.id === 'IBAN' && Boolean(personalInfoDefaults.IBAN)}
      />
    );
  };

  const renderItem = (item: KycVisibleItem, index: number) => {
    if (item.type === 'group') {
      return (
        <View key={`group-${index}-${item.id}`} style={viewStyle.group}>
          <Title label={languageUtil.translate({ en: item.titleEn, ar: item.titleAr })} textSize="XL" />
          {item.questions.map((question) => renderQuestion(question))}
        </View>
      );
    }
    return renderQuestion(item.question);
  };

  return (
    <ScreenWithFormik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: { key: 'neopWallet&Vas.DarahimPersonalQuestions.Header' },
        stepsProps: { steps: TOTAL_STEPS, currentStep: KYC_STEP.PERSONAL_INFO_QUESTIONS },
      }}
      footerProps={{
        primaryButton: { label: { key: 'General.Next' } },
      }}
    >
      {({ values }) => (
        <View style={viewStyle.container}>
          {fieldsLoading
            ? Array.from({ length: 12 }).map((_, index) => <InputField key={index} skeleton />)
            : getVisibleKycItems(sectionQuestions, allQuestions, values).map((item, index) => renderItem(item, index))}
        </View>
      )}
    </ScreenWithFormik>
  );
};

export default React.memo(DrahimPersonalInfoQuestions);
