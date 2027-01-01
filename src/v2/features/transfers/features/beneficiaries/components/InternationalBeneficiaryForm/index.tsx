/**
 * InternationalBeneficiaryForm
 *
 * Self-contained screen — calls useController internally.
 * Modes from route name: CREATE | EDIT | MISSING.
 */

import React, { useEffect, useMemo } from 'react';
import { useFormikContext } from 'formik';
import { useTranslation } from 'react-i18next';
import ScreenWithFormik from 'src/v2/components/templates/screens/screenWithFormik';
import type { IChoiceBarProps } from 'src/v2/components/organisms/choiceBar';
import BeneficiaryFormFields from 'src/v2/features/transfers/components/beneficiaryFormFields';
import Loader from 'src/v2/components/atoms/loader';
import ErrorView from 'src/v2/components/molecules/errorView';
import Card from 'src/v2/components/atoms/card';
import Title from 'src/v2/components/atoms/title';
import View from 'src/v2/components/atoms/view';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { getTranslationCard } from 'src/v2/features/transfers/utils/translationUtils';
import {
  SanctionCheckModal,
} from 'src/v2/features/transfers/features/internationalTransfer/components';
import { useController } from './useController';
import type { BeneficiaryField } from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import Disclaimer from 'src/v2/components/molecules/disclaimer';

const HEADER_LABEL: Record<string, { key: string }> = {
  CREATE: { key: 'BeneficiaryDetails.Header' },
  EDIT: { key: 'Edit.Beneficiary.Header' },
  MISSING: { key: 'neopRemitt.TransD8.Title1' },
};

const FOOTER_LABEL: Partial<Record<string, { key: string }>> = {
  EDIT: { key: 'General.Save' },
};

const FormValuesSync: React.FC<{
  formValuesRef: React.MutableRefObject<Record<string, any>>;
}> = ({ formValuesRef }) => {
  const { values } = useFormikContext<Record<string, any>>();
  useEffect(() => {
    formValuesRef.current = values;
  }, [values, formValuesRef]);
  return null;
};

const InternationalBeneficiaryForm: React.FC = () => {
  const { t } = useTranslation();
  const viewStyle = useStyle(styles);

  const {
    groupedFields,
    initialValues,
    validationSchema,
    loading,
    handleSubmit,
    handleRetry,
    mode,
    deliveryOption,
    countryCode,
    currencyCode,
    beneficiaryType,
    beneficiaryTypeChips,
    shouldShowBeneficiaryTypeTabs,
    disabledFieldNames,
    formValuesRef,
    handleSelectMyself,
    handleSelectOther,
    sanctionCheckModalRef,
    transferPathLabel,
    formRef,
  } = useController();

  const isCreate = mode === 'CREATE';
  const isMissing = mode === 'MISSING';
  const hasFields = useMemo(
    () => Object.values(groupedFields).some((fields) => fields.length > 0),
    [groupedFields]
  );
  const hasData = !loading && hasFields;

  const chipsInitialIndex =
    beneficiaryType === 'MYSELF' ? beneficiaryTypeChips.length - 1 : 0;

  const filterProps = useMemo<IChoiceBarProps<any> | undefined>(
    () =>
      shouldShowBeneficiaryTypeTabs && hasData
        ? {
            chipsList: beneficiaryTypeChips as unknown as any[],
            initialIndex: chipsInitialIndex,
            onPress: (payload: any) =>
              (payload as unknown as string) === 'OTHER'
                ? handleSelectOther()
                : handleSelectMyself(),
          }
        : undefined,
    [
      shouldShowBeneficiaryTypeTabs,
      hasData,
      beneficiaryTypeChips,
      chipsInitialIndex,
      handleSelectOther,
      handleSelectMyself,
    ]
  );

  const footerLabel = FOOTER_LABEL[mode] ?? { key: 'General.Next' };
  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: footerLabel,
        disabled: loading || !hasFields,
        loading,
      },
    }),
    [footerLabel, loading, hasFields]
  );

  const screenProps = useMemo(
    () => ({
      initialValues,
      validationSchema,
      onSubmit: handleSubmit,
      headerProps: {
        headerLabel: HEADER_LABEL[mode],
        closeIndicator: 'POP' as const,
        subTitleLabel: transferPathLabel,
      },
      footerProps,
      enableReinitialize: true,
    }),
    [
      initialValues,
      validationSchema,
      handleSubmit,
      mode,
      footerProps,
      transferPathLabel,
    ]
  );

  const renderContent = () => {
    if (loading && !hasFields) {
      return (
        <View style={viewStyle.loadingContainer}>
          <Loader size="large" />
        </View>
      );
    }

    if (!loading && !hasFields) {
      return (
        <ErrorView
          titleLabel={{ key: 'General.NoData' }}
          subTitleLabel="Please try again later or contact support for assistance"
          iconName="dmpSplit-info-red"
          cta={
            !isMissing && handleRetry
              ? {
                  label: { key: 'General.Retry' },
                  iconName: 'reloadArrow',
                  onPress: handleRetry,
                }
              : undefined
          }
        />
      );
    }

    return (
      <>
        {isCreate && formValuesRef && (
          <FormValuesSync formValuesRef={formValuesRef} />
        )}
        {Object.entries(groupedFields).map(
          ([sectionName, sectionFields]: [string, BeneficiaryField[]]) => {
            return (
              sectionFields?.length > 0 && (
                <Card key={sectionName} style={viewStyle.card}>
                  <View style={viewStyle.title}>
                    <Title
                      label={
                        sectionName != 'commonFields'
                          ? { key: 'beneficiaries.creation.mto.details' }
                          : getTranslationCard(
                              sectionName.toLocaleLowerCase(),
                              t
                            )
                      }
                      textSize="XL"
                    />
                  </View>
                  <BeneficiaryFormFields
                    fields={sectionFields}
                    loading={loading}
                    countryCode={countryCode}
                    currencyCode={currencyCode}
                    deliveryOption={deliveryOption}
                    disabledFieldNames={
                      isCreate ? disabledFieldNames : undefined
                    }
                  />
                </Card>
              )
            );
          }
        )}
        <Disclaimer
          message="neopIntrans.BeneDeti.Hint1"
          showCloseButton={false}
        />
      </>
    );
  };

  return (
    <>
      <ScreenWithFormik innerRef={formRef} filterProps={filterProps} {...(screenProps as any)}>
        {renderContent()}
      </ScreenWithFormik>
      {isMissing && (
        <>
          <SanctionCheckModal ref={sanctionCheckModalRef} />
        </>
      )}
    </>
  );
};

export default React.memo(InternationalBeneficiaryForm);
