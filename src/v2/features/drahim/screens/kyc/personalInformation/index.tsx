import React from 'react';
import { Field } from 'formik';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithFormik from '../../../../../components/templates/screens/screenWithFormik';
import View from '../../../../../components/atoms/view';
import InputField from '../../../../../components/atoms/inputField';
import usePersonalInformationController from './controller';
import { TOTAL_STEPS, KYC_STEP } from '../constants';
import styles from './styles';

const DrahimPersonalInformation: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { t } = useTranslation();
  const { fields, fieldsLoading, initialValues, validationSchema, onSubmit } =
    usePersonalInformationController();


  return (
    <ScreenWithFormik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key:"neopWallet&Vas.DarahimInfo.Header"},
        stepsProps: { steps: TOTAL_STEPS, currentStep: KYC_STEP.PERSONAL_INFORMATION },
      }}
      footerProps={{
        primaryButton: { label: { key: 'General.Next' } },
      }}
    >
      {() => (
        <View style={viewStyle.container}>
          {fieldsLoading ? (
            Array.from({ length: 12 }).map((_, index) => (
              <InputField key={index} skeleton />
            ))
          ) : (
            fields.map(({ name, label, component, ...extraProps }) => {
              const resolvedLabel = `${t(label.key)} *`;
              return (
                <Field
                  key={name}
                  name={name}
                  label={resolvedLabel}
                  placeholder={resolvedLabel}
                  component={component}
                  {...extraProps}
                />
              );
            })
          )}
        </View>
      )}
    </ScreenWithFormik>
  );
};

export default React.memo(DrahimPersonalInformation);
