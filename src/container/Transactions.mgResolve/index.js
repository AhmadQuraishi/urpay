import getTestId from 'urpay/utils/getTestId';
import React, {forwardRef, useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {MgResolveSenderInfoForm} from './mgResolveSenderInfoForm';
import {Loader} from '../../components/Loader';
import {MgResolveReceiverForm} from './mgResolveReveiverInfoForm';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  transactionDetails: Object,
  ref: any,
};

export type dataToSendType = {
  senderCitizenship: string,
  senderCityOfBirth: string,
  senderCountryOfBirth: string,
  senderDateOfBirth: string,
  senderFatherName: string,
  senderFirstName: string,
  senderGrandFatherName: string,
  senderLastName: string,
  senderMobile: string,
  senderOccupation: string,
  receiverCitizenship: string,
  receiverCityOfBirth: string,
  receiverCountryOfBirth: string,
  receiverDateOfBirth: string,
  receiverFatherName: string,
  receiverFirstName: string,
  receiverGrandFatherName: string,
  receiverLastName: string,
  receiverMobile: string,
  receiverOccupation: string,
  senderReceiverRelationship: string,
  purposeOfTransaction: string,
  transactionId: string,
  walletNumber: string,
};

export type MgResolveContextType = {
  setActiveStep(step: number): void,
  dataToSendType: dataToSendType,
  countriesList: any,
};

export const Moneygram_Resolve = forwardRef((props, ref) => {
  const transactionDetails = props.route.params.transactionDetails;
  const dispatch = useDispatch();
  const {t} = useTranslation();
  
  // Get resolve flags from transaction details
  const isSenderResolveNeeded = 
    transactionDetails?.enabledActions?.isSenderResolveNeeded || false;
  const isReceiverResolveNeeded = 
    transactionDetails?.enabledActions?.isReceiverResolveNeeded || false;
  
  // Always start with sender form (step 0)
  const [activeStep, setActiveStep] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [countriesList, setCountriesList] = React.useState(null);
  const navigation = useNavigation();
  const route = useRoute();
  const {AppStylesV2} = useTheme();

  const userWallets = useSelector(getUserWallets);
  const [beneficiaryDetails, setBeneficiaryDetails] = React.useState();

  const isWU = useMemo(
    () =>
      [
        Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER,
        Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT,
        Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER,
      ].includes(transactionDetails?.transactionRequestType),
    [transactionDetails?.transactionRequestType]
  );

  const isRIA = useMemo(
    () =>
      [
        Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
        Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT,
      ].includes(transactionDetails?.transactionRequestType),
    [transactionDetails?.transactionRequestType]
  );

  const wuReceiverInfo =
    transactionDetails?.wuAdditionalInfo?.transactionAdditionalInfo?.receiver ||
    null;
  const isTransFast = useMemo(
    () =>
      [Util.Constants.TRANSACTION_REQUEST_TYPES.TRANSFAST_TRANSFER].includes(
        transactionDetails?.transactionRequestType
      ),
    [transactionDetails?.transactionRequestType]
  );

  const [dataToSend, setDataToSend] = React.useState({
    senderCitizenship: null,
    senderCityOfBirth: null,
    senderCountryOfBirth: null,
    senderDateOfBirth: null,
    senderFatherName: null,
    senderGrandFatherName: null,
    senderFirstName: transactionDetails?.moneygramTransactionInfo
      ?.senderFirstName
      ? transactionDetails?.moneygramTransactionInfo?.senderFirstName
      : null,
    senderLastName: transactionDetails?.moneygramTransactionInfo?.senderLastName
      ? transactionDetails?.moneygramTransactionInfo?.senderLastName
      : null,
    senderMobile: null,
    senderOccupation: null,
    receiverCitizenship: wuReceiverInfo?.nationality,
    receiverCityOfBirth: wuReceiverInfo?.cityOfBirth,
    receiverCountryOfBirth: wuReceiverInfo?.countryOfBirth,
    receiverDateOfBirth: wuReceiverInfo?.dateOfBirth,
    receiverFatherName: wuReceiverInfo?.middleName,
    receiverFirstName:
      transactionDetails?.beneficiaryDetails?.beneficiary?.firstName ??
      transactionDetails?.moneygramTransactionInfo?.receiverFirstName ??
      null,
    receiverGrandFatherName: wuReceiverInfo?.thirdName,
    receiverLastName:
      transactionDetails?.beneficiaryDetails?.beneficiary?.lastName ??
      transactionDetails?.moneygramTransactionInfo?.receiverLastName ??
      null,
    receiverMobile: wuReceiverInfo?.mobile,
    receiverOccupation: wuReceiverInfo?.occupation,
    senderReceiverRelationship: null,
    purposeOfTransaction: null,
    transactionId:
      transactionDetails.transactionReferenceId ||
      transactionDetails?.walletTransactionInfo?.transactionReferenceNumber,
    walletNumber: userWallets[0].id,
    receiverAddress: wuReceiverInfo?.address ?? null,
  });

  useEffect(() => {
    getCountriesList().then();
  }, []);

  const getCountriesList = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.MoneyGram.getMoneyGramLookup({
        returnCountriesList: true,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      //setup dropdown options
      let countriesList = response.body.countriesList.map((country) => ({
        label: country.countryName,
        value: country.countryCode,
      }));
      countriesList = Util.Functions.Fil(countriesList);
      setCountriesList(countriesList);
      await getBeneficiaryDetails();
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const getBeneficiaryDetails = async () => {
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
        beneficiaryId:
          transactionDetails.walletTransactionInfo?.beneficiaryId ||
          transactionDetails.beneficiaryDetails?.beneficiary?.beneficiaryId,
      });

      if (response.withError === true) {
        return;
      }
      setBeneficiaryDetails(response.body);
      setTheTransactionInfo({
        senderReceiverRelationship: response.body.relationship,
      });
    } catch (e) {
      //dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const resolveTransaction = async (dataToSend) => {
    try {
      setLoading(true);
      let response;
      const mappedData = {
        purposeOfTransaction: dataToSend.purposeOfTransaction,
        receiver: {
          cityOfBirth: dataToSend.receiverCityOfBirth,
          countryOfBirth: dataToSend.receiverCountryOfBirth,
          dateOfBirth: dataToSend.receiverDateOfBirth,
          firstName: dataToSend.receiverFirstName,
          lastName: dataToSend.receiverLastName,
          middleName: dataToSend.receiverFatherName,
          mobile: dataToSend.mobile ?? dataToSend.receiverMobile,
          nationality:
            transactionDetails?.beneficiaryDetails?.beneficiary?.countryCode,
          occupation: dataToSend.receiverOccupation,
          thirdName: dataToSend.receiverGrandFatherName,
          address: dataToSend.receiverAddress,
          fullName:
            transactionDetails?.beneficiaryDetails?.beneficiary
              ?.accountHolderName,
          citizenship: dataToSend?.receiverCitizenship,
          beneficiaryId:
            transactionDetails.walletTransactionInfo?.beneficiaryId ||
            transactionDetails.beneficiaryDetails?.beneficiary?.beneficiaryId,
        },
        sender: {
          cityOfBirth: dataToSend.senderCityOfBirth,
          countryOfBirth: dataToSend.senderCountryOfBirth,
          dateOfBirth: dataToSend.senderDateOfBirth,
          firstName: dataToSend.senderFirstName,
          lastName: dataToSend.senderLastName,
          middleName: dataToSend.senderFatherName,
          mobile: dataToSend.senderMobile,
          nationality: dataToSend.senderCitizenship,
          occupation: dataToSend.senderOccupation?.toString(),
          receiverRelationship: dataToSend.senderReceiverRelationship,
          thirdName: dataToSend.senderGrandFatherName,
        },
        transactionReferenceNumber: dataToSend.transactionId,
        walletNumber: dataToSend.walletNumber,
      };
      if (isWU) {
        response = await API.API_Calls.WesternUnion.resolveForm({
          mtoType: Util.Constants.TRANSFER_OPTIONS.WU,
          ...mappedData,
          externalTransactionId:
            transactionDetails?.consumerTransactionInfo?.externalTransactionId,
        });
      } else if (isTransFast) {
        response = await API.API_Calls.Transfast.resolveForm({
          mtoType: Util.Constants.TRANSFER_OPTIONS.TRANSFAST,
          purposeOfTransaction: dataToSend.purposeOfTransaction,
          receiver: {
            cityOfBirth: dataToSend.receiverCityOfBirth,
            countryOfBirth: dataToSend.receiverCountryOfBirth,
            dateOfBirth: dataToSend.receiverDateOfBirth,
            firstName: dataToSend.receiverFirstName,
            lastName: dataToSend.receiverLastName,
            middleName: dataToSend.receiverFatherName,
            mobile: dataToSend.mobile ?? dataToSend.receiverMobile,
            nationality:
              transactionDetails?.beneficiaryDetails?.beneficiary?.countryCode,
            occupation: dataToSend.receiverOccupation,
            thirdName: dataToSend.receiverGrandFatherName,
            address: dataToSend.receiverAddress,
            fullName:
              transactionDetails?.beneficiaryDetails?.beneficiary
                ?.accountHolderName,
            citizenship: dataToSend?.receiverCitizenship,
          },
          sender: {
            cityOfBirth: dataToSend.senderCityOfBirth,
            countryOfBirth: dataToSend.senderCountryOfBirth,
            dateOfBirth: dataToSend.senderDateOfBirth,
            firstName: dataToSend.senderFirstName,
            lastName: dataToSend.senderLastName,
            middleName: dataToSend.senderFatherName,
            mobile: dataToSend.senderMobile,
            nationality: dataToSend.senderCitizenship,
            occupation: dataToSend.senderOccupation?.toString(),
            receiverRelationship: dataToSend.senderReceiverRelationship,
            thirdName: dataToSend.senderGrandFatherName,
          },
          transactionReferenceNumber: dataToSend.transactionId,
          walletNumber: dataToSend.walletNumber,
          externalTransactionId:
            transactionDetails?.consumerTransactionInfo?.externalTransactionId,
        });
      } else if (isRIA) {
        response = await API.API_Calls.Ria.resolveForm({
          mtoType: Util.Constants.TRANSFER_OPTIONS.RIA,
          ...mappedData,
          externalTransactionId:
          transactionDetails?.consumerTransactionInfo?.externalTransactionId,
        });
      } else {
        // Use V2 API for MoneyGram
        const requestPayload = {
          purposeOfTransaction: dataToSend.purposeOfTransaction,
          transactionReferenceNumber: dataToSend.transactionId,
          walletNumber: dataToSend.walletNumber,
          beneficiaryId: dataToSend.beneficiaryId,
          externalTransactionId:
            transactionDetails?.consumerTransactionInfo?.externalTransactionId,
          isSenderResolveNeeded,
          isReceiverResolveNeeded,
          receiver: {
            cityOfBirth: dataToSend.receiverCityOfBirth,
            countryOfBirth: dataToSend.receiverCountryOfBirth,
            countryOfResidence: dataToSend.receiverCountryOfBirth,
            citizenship: dataToSend.receiverCitizenship,
            dateOfBirth: dataToSend.receiverDateOfBirth,
            firstName: dataToSend.receiverFirstName,
            lastName: dataToSend.receiverLastName,
            middleName: dataToSend.receiverFatherName,
            mobile: dataToSend.receiverMobile,
            mobileCountryCode: transactionDetails?.beneficiaryDetails?.beneficiary?.receiverPhoneCountryCode, // Not collected in current form, can be added if needed
            nationality: dataToSend.receiverCitizenship,
            occupation: dataToSend.receiverOccupation,
            thirdName: dataToSend.receiverGrandFatherName,
            address: dataToSend.receiverAddress,
          },
          sender: {
            cityOfBirth: dataToSend.senderCityOfBirth,
            countryOfBirth: dataToSend.senderCountryOfBirth,
            dateOfBirth: dataToSend.senderDateOfBirth,
            citizenship: dataToSend.senderCitizenship,
            firstName: dataToSend.senderFirstName,
            lastName: dataToSend.senderLastName,
            middleName: dataToSend.senderFatherName,
            nationality: dataToSend.senderCitizenship,
            occupation: dataToSend.senderOccupation?.toString(),
            receiverRelationship: dataToSend.senderReceiverRelationship,
            thirdName: dataToSend.senderGrandFatherName,
          },
        };
        response = await API.API_Calls.MoneyGram.resolveMoneygramV2(
          requestPayload
        );
      }

      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      dispatch(SetToast(t('IntTransfer.CompleteInfo.SuccessMsg'), 'success'));
      if (route.params?.onSuccess) {
        await route.params?.onSuccess();
      }

      navigation.goBack();
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const setSenderInfo = (newInfo: Object) => {
    const data = {
      ...dataToSend,
      ...newInfo,
    };
    setDataToSend(data);
    
    // Always move to receiver form next
    setActiveStep(activeStep + 1);
  };

  const setReceiverInfo = (newInfo: Object) => {
    const data = {
      ...dataToSend,
      ...newInfo,
      beneficiaryId:
        transactionDetails.walletTransactionInfo?.beneficiaryId ||
        transactionDetails.beneficiaryDetails?.beneficiary?.beneficiaryId,
    };
    setDataToSend(data);
    resolveTransaction(data).then();
  };

  const setTheTransactionInfo = (newInfo: Object) => {
    if (newInfo) {
      setDataToSend({...dataToSend, ...newInfo});
    }
  };

  const setStep = (step: number) => {
    setActiveStep(step);
  };

  return (
    <View {...getTestId('View.17962880-6eb6-47ff-8793-5b36b3bd9a9a')}>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.3cc9d614-eb86-45da-a6d3-fd12222d8734')}
        unmountComp={false}
        keepComponentIndex={[0]}
        activeStep={activeStep}
        style={{backgroundColor: AppStylesV2.background_default}}
        states={{
          setActiveStep: setStep,
          setTransactionInfo: setTheTransactionInfo,
          setSenderInfo: setSenderInfo,
          setReceiverInfo: setReceiverInfo,
          close: navigation.goBack,
          dataToSend: dataToSend,
          transactionDetails: transactionDetails,
          countriesList: countriesList,
          beneficiaryDetails: beneficiaryDetails,
          isWU,
          isSenderResolveNeeded,
          isReceiverResolveNeeded,
          isTransFast,
        }}>
        <MgResolveSenderInfoForm
          {...getTestId(
            'MgResolveSenderInfoForm.96c0bdd2-427f-4998-a56e-ab818ab6e756'
          )}
        />
        <MgResolveReceiverForm
          {...getTestId(
            'MgResolveReceiverForm.8b838b93-8672-4305-94c1-85a29141dc76'
          )}
        />
      </MultiStepFlow>
      <Loader
        {...getTestId('Loader.1abb115e-9af5-43ec-9bb2-09f1ae5ef297')}
        visible={loading}
      />
    </View>
  );
});
