// @flow

import getTestId from 'urpay/utils/getTestId';
import { useNavigation } from '@react-navigation/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import ModalHeader from '../../components/modalHeader';
import { MultiStepFlow } from '../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../components/PageContainer';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import { SendMoneyToBeneficiaryIVR } from './sendMoneyToBeneficiaryIVR';
import { SendMoneyToBeneficiaryIVR_Result } from './sendMoneyToBeneficiaryIVR_Result';
import { SendMoneyToInternationalBeneficiaryCreateNewConfirmation } from './sendMoneyToInternationalBeneficiaryCreateNewConfirmation';
import { SendMoneyToInternationalBeneficiaryCreateNewDynamicFields } from './sendMoneyToInternationalBeneficiaryCreateNewDynamicFields';
import { SendMoneyToInternationalBeneficiaryCreateNewOTP } from './sendMoneyToInternationalBeneficiaryCreateNewOTP';
import { SendMoneyToInternationalBeneficiaryCreateNewStep1 } from './sendMoneyToInternationalBeneficiaryCreateNewStep1';
import { SendMoneyToInternationalBeneficiaryCreateNewStep2 } from './sendMoneyToInternationalBeneficiaryCreateNewStep2';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  onSearch: (search: string) => void,
  onRefresh: () => void,
};

export type SendMoneyToInternationalBeneficiaryCreateNewContextType = {
  values: {
    details: Object[],
    dataToSend: Object,
    profileShowingName: string,
    formValues: Object,
    dynamicFields: [],
    countriesList: [],
    deliveryOptions: [],
    countryCurrencies: [],
    // details after successful  creation
    beneficiaryId: string,
    status: string,
  },
  listViewRef: { current: any },
  setFormValues(data: any): void,
  setActiveStep(step: number): void,
  //this will be used in the confirmation to show the right label for dynamic fields
  dynamicFieldsLabels: { [string]: string },
  setDynamicFieldsLabels: (dynamicFields: { [string]: string }) => void,
};

export const SendMoneyToInternationalBeneficiaryCreateNew = (
  props: Props
): React.Node => {
  const { AppStylesV2 } = useTheme();
  const [activeStep, setActiveStep] = React.useState(0);
  const [dynamicFields, setDynamicFields] = React.useState(null);
  const [values, setValues] = React.useState<any>({});
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  const setFormValues = (newValues: Object) => {
    setValues({ ...values, ...newValues });
  };

  const setStep = (step: number) => {
    setActiveStep(step);
  };

  const getHeaderTitle = () => {
    switch (activeStep) {
      case 0:
      case 1:
      case 2:
        return t('beneficiaries.createBeneficiary');
        break;
      case 3:
        return t('beneficiaries.confirmation');
        break;
      case 4:
        return '';
        break;
    }
  };

  const getHeaderMessage = () => {
    if (activeStep === 0) {
      return t('beneficiaries.messages.30');
    } else if (activeStep === 1 || activeStep === 2) {
      return t('beneficiaries.messages.37');
    } else if (activeStep === 3) {
      return t('beneficiaries.messages.38');
    } else {
      return '';
    }
  };

  const handleBack = () => {
    // TODO: handle dynamic case
    if (activeStep === 3 && values.dynamicFields?.length === 0) {
      setActiveStep(1);
    } else {
      setActiveStep(activeStep - 1);
    }
  };

  const closeModel = () => {
    navigation.goBack();
  };

  const onSuccess = () => {
    setStep(6);
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.a41ddead-addd-4b40-904d-bca294361267')}
      style={{ backgroundColor: AppStylesV2.background_light, flex: 1 }}
    >
      <ModalHeader
        {...getTestId('ModalHeader.e89d22de-1a61-4bfe-8309-132f10307310')}
        title={getHeaderTitle()}
        subTitle={getHeaderMessage()}
        withBack={activeStep >= 1 && activeStep <= 3}
        backAction={handleBack}
        onClose={closeModel}
        style={{ paddingHorizontal: 20 }}
      />
      <PageContainer
        {...getTestId('PageContainer.d56ca9e2-7ab0-494c-bdf4-aec33d7c25ca')}
        bgColor={AppStylesV2.background_light}
        withPadding={false}
        withScroll={true}
        withBottomPadding={false}
        style={{
          marginTop: 15,
          flex: activeStep === 3 ? 0 : 1,
        }}
      >
        <MultiStepFlow
          {...getTestId('MultiStepFlow.a0be09f4-d855-4f8e-a68d-68f5099bcea9')}
          activeStep={activeStep}
          unmountComp={false}
          keepComponentIndex={[0]}
          states={{
            values: values,
            dynamicFieldsLabels: dynamicFields,
            setDynamicFieldsLabels: setDynamicFields,
            close: closeModel,
            setFormValues: setFormValues,
            setActiveStep: setStep,
            type: 'INTERNATIONAL',
            onSuccess: onSuccess,
          }}
        >
          <SendMoneyToInternationalBeneficiaryCreateNewStep1
            {...getTestId(
              'SendMoneyToInternationalBeneficiaryCreateNewStep1.f5ebaa79-0530-4245-854b-de46e6e8c58c'
            )}
          />
          <SendMoneyToInternationalBeneficiaryCreateNewStep2
            {...getTestId(
              'SendMoneyToInternationalBeneficiaryCreateNewStep2.9435d47e-a99b-4451-95bc-9b3b5ddc1eb9'
            )}
          />
          <SendMoneyToInternationalBeneficiaryCreateNewDynamicFields
            {...getTestId(
              'SendMoneyToInternationalBeneficiaryCreateNewDynamicFields.a5f19a04-3b70-41ed-b972-4293d4dd7b8a'
            )}
          />
          <SendMoneyToInternationalBeneficiaryCreateNewConfirmation
            {...getTestId(
              'SendMoneyToInternationalBeneficiaryCreateNewConfirmation.e5cbbfef-c8a2-4224-a250-fb127d17d51f'
            )}
          />
          <SendMoneyToInternationalBeneficiaryCreateNewOTP
            {...getTestId(
              'SendMoneyToInternationalBeneficiaryCreateNewOTP.4582cbdc-c881-4587-ba58-a20eddaac355'
            )}
          />
          <SendMoneyToBeneficiaryIVR
            {...getTestId(
              'SendMoneyToBeneficiaryIVR.a067edc7-f985-4c39-b24e-59147dc338f6'
            )}
          />
          <SendMoneyToBeneficiaryIVR_Result
            {...getTestId(
              'SendMoneyToBeneficiaryIVR_Result.b438029e-d1db-45d7-9dbd-d6c3c83af565'
            )}
          />
        </MultiStepFlow>
      </PageContainer>
    </SafeAreaView>
  );
};
