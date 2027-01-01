// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../../../components/PageContainer';
import {MultiStepFlow} from '../../../../components/MultiStepFlow/multiStepFlow';
import {FillBeneficiaryDetailsH2HStep1} from './fillBeneficiaryDetailsH2HStep1';
import {FillBeneficiaryDetailsH2HStep2} from './fillBeneficiaryDetailsH2HStep2';
import {useNavigation} from '@react-navigation/native';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      beneficiaryId: string,
      beneficiaryDetails: {},
      firstTime?: boolean,
      onSuccess: () => {},
    },
  },
};

export const FillBeneficiaryDetailsH2H = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [values, setValues] = React.useState({
    deliveryOption: props.route?.params?.beneficiaryDetails?.deliveryOption,
  });
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const setFormValues = (newValues: any) => {
    setValues({
      ...values,
      ...newValues,
    });
  };

  const close = () => {
    navigation.goBack();
  };

  const setStep = (step: number) => {
    setActiveStep(step);
  };

  const onSuccess = (beneficiaryId) => {
    props.route?.params?.onSuccess?.(beneficiaryId, true);
    close();
  };

  const onSubmit = (formValues, setLoading) => {
    return new Promise(async (resolve, reject) => {
      setLoading(true);
      const {beneficiaryDetails} = props.route?.params || {};
      try {
        if (beneficiaryDetails.beneficiaryId) {
          const response =
            await API.API_Calls.Beneficiaries.editBeneficiaryDetails({
              accountHolderName: beneficiaryDetails.accountHolderName,
              address: formValues.address,
              deliveryOption: values.deliveryOption,
              beneficiaryId: beneficiaryDetails.beneficiaryId,
              citizenship: formValues.citizenship,
              city: formValues.city,
              identity: formValues.idNumber
                ? {
                    idNumber: formValues.idNumber,
                    idType: formValues.idType,
                  }
                : undefined,
              nickName: beneficiaryDetails.nickName,
              relationship: beneficiaryDetails.relationship,
              moneyTransferOperators: {
                hostToHost: {
                  bank: {
                    bankId: formValues.bank.bankCode,
                    bankCode: formValues.bank.swiftCode,
                    bankNameEn: formValues.bank.bankName,
                    // branchCode: multiStepContext.values.bankBranch.value,
                    // branchName: multiStepContext.values.bankBranch.label,
                  },
                  accountType: formValues.accountType,
                  accountNumber: formValues.accountNumber,
                  buildingNumber: formValues.buildingNumber,
                  ifscCode: formValues.ifscCode,
                  email: formValues.email,
                  state: formValues.state,
                  streetName: formValues.streetName,
                  zipCode: formValues.zipCode,
                },
              },
            });
          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            reject();
          } else {
            onSuccess(response.body.beneficiaryId, true);
            dispatch(
              SetToast(
                props.route?.params?.firstTime
                  ? t('beneficiaries.messages.feesUpdatedForMTO', {
                      mto: t('beneficiaries.H2H'),
                    })
                  : t('beneficiaries.messages.36'),
                'success'
              )
            );
            resolve();
          }
        } else {
          onSuccess(
            {
              hostToHost: {
                bank: {
                  bankId: formValues.bank.bankCode,
                  bankCode: formValues.bank.swiftCode,
                  bankNameEn: formValues.bank.bankName,
                  branchCode: formValues.bankBranch.value,
                  branchName: formValues.bankBranch.label,
                },
                accountType: formValues.accountType,
                accountNumber: formValues.accountNumber,
                buildingNumber: formValues.buildingNumber,
                ifscCode: formValues.ifscCode,
                email: formValues.email,
                state: formValues.state,
                streetName: formValues.streetName,
                zipCode: formValues.zipCode,
              },
            },
            true
          );
          resolve();
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
        reject();
      }
      setLoading(false);
    });
  };

  return (
    <View
      {...getTestId('View.4f5a940d-05ca-418c-9417-cc41da8a4e46')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        height: '100%',
      }}>
      <PageContainer
        {...getTestId('PageContainer.00cb846b-5d7e-45d7-945f-12cecb160b3d')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        style={{marginTop: 15, height: '100%'}}>
        <MultiStepFlow
          {...getTestId('MultiStepFlow.de26bfe8-25a0-4b5f-bd14-eca56b85598a')}
          activeStep={activeStep}
          unmountComp={false}
          keepComponentIndex={[0]}
          states={{
            values: values,
            setFormValues: setFormValues,
            setActiveStep: setStep,
            beneficiaryDetails: props.route?.params?.beneficiaryDetails,
            isFirstTime: props.route?.params?.firstTime,
            close: close,
            onSuccess: onSuccess,
          }}>
          <FillBeneficiaryDetailsH2HStep1
            {...getTestId(
              'FillBeneficiaryDetailsH2HStep1.33e4a415-c054-41ca-8640-d4fee2bf3447'
            )}
            onSubmit={onSubmit}
          />
          <FillBeneficiaryDetailsH2HStep2
            {...getTestId(
              'FillBeneficiaryDetailsH2HStep2.19fed672-cdab-400b-a9cf-1b9bd4c33daf'
            )}
            onSubmit={onSubmit}
          />
        </MultiStepFlow>
      </PageContainer>
    </View>
  );
};
