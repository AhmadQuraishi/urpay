import {useCallback, useEffect, useMemo, useState} from 'react';
import {useRoute, useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserWallets,
  getUserDetails,
  getUserMobile,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import {MgResolveScreenNames, IMgResolveStates} from './types';

const UNEMPLOYMENT_LABEL_VAL5 = '99';
const UNEMPLOYMENT_LABEL = 'Unemployed';

const useController = () => {
  const route = useRoute() as any;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);
  const consumerDetails = useSelector(getUserDetails);
  const userMobile = useSelector(getUserMobile);

  const [activeStep, setActiveStep] = useState<MgResolveScreenNames>(
    MgResolveScreenNames.SENDER_INFO
  );
  const [beneficiaryDetails, setBeneficiaryDetails] = useState<any>();
  const [senderData, setSenderData] = useState<any>({});
  const [receiverData, setReceiverData] = useState<any>({});

  const transactionDetails = route.params?.transactionDetails;

  const isWU = useMemo(
    () =>
      [
        Util.Constants.TRANSACTION_REQUEST_TYPES.WU_CASH_TRANSFER,
        Util.Constants.TRANSACTION_REQUEST_TYPES.WU_ACCOUNT_DEPOSIT,
        Util.Constants.TRANSACTION_REQUEST_TYPES.WU_WALLET_TRANSFER,
      ].includes(transactionDetails?.transactionRequestType),
    [transactionDetails?.transactionRequestType]
  );

  const wuReceiverInfo =
    transactionDetails?.wuAdditionalInfo?.transactionAdditionalInfo?.receiver ||
    null;

  // Fetch beneficiary details on mount
  useEffect(() => {
    const fetchBeneficiaryDetails = async () => {
      try {
        const response =
          await API.API_Calls.Beneficiaries.getBeneficiaryDetails({
            beneficiaryId:
              transactionDetails.walletTransactionInfo?.beneficiaryId ||
              transactionDetails.beneficiaryDetails?.beneficiary
                ?.beneficiaryId,
          });

        if (!response.withError) {
          setBeneficiaryDetails(response.body);
          // Pre-populate sender receiver relationship if available
          if (response.body.relationship) {
            setSenderData((prev: any) => ({
              ...prev,
              senderReceiverRelationship: response.body.relationship,
            }));
          }
        }
      } catch (e) {
        console.error('Error fetching beneficiary details:', e);
      }
    };

    fetchBeneficiaryDetails();
  }, [transactionDetails]);

  // Initialize sender data with user details
  useEffect(() => {
    const occupation = consumerDetails?.jobCategory
      ? Util.Functions.getStrapiList('003')?.find(
          (v: any) => v.val5 === consumerDetails?.jobCategory
        )
      : null;

    const occupationValue = isWU
      ? occupation?.val5 || UNEMPLOYMENT_LABEL_VAL5
      : occupation?.name_en || UNEMPLOYMENT_LABEL;

    setSenderData((prev: any) => ({
      senderCitizenship: consumerDetails?.nationality,
      senderCountryOfBirth: consumerDetails?.nationality,
      senderDateOfBirth: moment(consumerDetails?.dateOfBirth)
        .locale('en')
        .format('YYYY-MM-DD'),
      senderFatherName: consumerDetails?.nameEn?.fatherName,
      senderFirstName: consumerDetails?.nameEn?.firstName,
      senderGrandFatherName: consumerDetails?.nameEn?.grandFatherName,
      senderLastName: consumerDetails?.nameEn?.familyName,
      senderMobile: userMobile,
      senderOccupation: occupationValue,
      ...prev,
    }));
  }, [consumerDetails, userMobile, isWU]);

  // Initialize receiver data
  useEffect(() => {
    setReceiverData({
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
      receiverAddress: wuReceiverInfo?.address ?? null,
    });
  }, [transactionDetails, wuReceiverInfo]);

  const isRIA = useMemo(
    () =>
      [
        Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH,
        Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_ACCOUNT_DEPOSIT,
      ].includes(transactionDetails?.transactionRequestType),
    [transactionDetails?.transactionRequestType]
  );

  const submitResolve = useCallback(
    async (receiverInfo: Partial<IMgResolveStates['receiverData']> = {}) => {
      try {
        const allData: any = {...senderData, ...receiverData, ...receiverInfo};

        const beneficiaryId =
          transactionDetails.walletTransactionInfo?.beneficiaryId ||
          transactionDetails.beneficiaryDetails?.beneficiary?.beneficiaryId;
        const transactionId =
          transactionDetails.transactionReferenceId ||
          transactionDetails?.walletTransactionInfo?.transactionReferenceNumber;
        const walletNumber = userWallets[0]?.id;
        const externalTransactionId =
          transactionDetails?.consumerTransactionInfo?.externalTransactionId;

        const beneficiary = transactionDetails?.beneficiaryDetails?.beneficiary;

        const baseReceiver = {
          cityOfBirth: allData.receiverCityOfBirth,
          countryOfBirth: allData.receiverCountryOfBirth,
          citizenship: allData.receiverCitizenship,
          dateOfBirth: allData.receiverDateOfBirth,
          firstName: allData.receiverFirstName,
          lastName: allData.receiverLastName,
          middleName: allData.receiverFatherName,
          mobile: allData.receiverMobile,
          occupation: allData.receiverOccupation,
          thirdName: allData.receiverGrandFatherName,
          address: allData.receiverAddress,
        };

        const baseSender = {
          cityOfBirth: allData.senderCityOfBirth,
          countryOfBirth: allData.senderCountryOfBirth,
          dateOfBirth: allData.senderDateOfBirth,
          firstName: allData.senderFirstName,
          lastName: allData.senderLastName,
          middleName: allData.senderFatherName,
          nationality: allData.senderCitizenship,
          occupation: allData.senderOccupation?.toString(),
          receiverRelationship: allData.senderReceiverRelationship,
          thirdName: allData.senderGrandFatherName,
        };

        const basePayload = {
          purposeOfTransaction: allData.purposeOfTransaction,
          transactionReferenceNumber: transactionId,
          walletNumber,
          externalTransactionId,
        };

        const mappedData = {
          ...basePayload,
          receiver: {
            ...baseReceiver,
            nationality: beneficiary?.countryCode,
            fullName: beneficiary?.accountHolderName,
            beneficiaryId,
          },
          sender: {
            ...baseSender,
            mobile: allData.senderMobile,
          },
        };

        let response;
        if (isWU) {
          response = await API.API_Calls.WesternUnion.resolveForm({
            mtoType: Util.Constants.TRANSFER_OPTIONS.WU,
            ...mappedData,
          });
        } else if (isRIA) {
          response = await API.API_Calls.Ria.resolveForm({
            mtoType: Util.Constants.TRANSFER_OPTIONS.RIA,
            ...mappedData,
          });
        } else {
          response = await API.API_Calls.MoneyGram.resolveMoneygramV2({
            ...basePayload,
            beneficiaryId,
            isSenderResolveNeeded:
              transactionDetails?.enabledActions?.isSenderResolveNeeded ||
              false,
            isReceiverResolveNeeded:
              transactionDetails?.enabledActions?.isReceiverResolveNeeded ||
              false,
            receiver: {
              ...baseReceiver,
              countryOfResidence: allData.receiverCountryOfBirth,
              mobileCountryCode: beneficiary?.receiverPhoneCountryCode,
              nationality: allData.receiverCitizenship,
            },
            sender: {
              ...baseSender,
              citizenship: allData.senderCitizenship,
            },
          });
        }

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(SetToast(t('IntTransfer.CompleteInfo.SuccessMsg'), 'success'));
        if (route.params?.onSuccess) {
          await route.params?.onSuccess();
        }

        navigation.goBack();
      } catch (e: any) {
        console.error(e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    },
    [
      senderData,
      receiverData,
      isWU,
      isRIA,
      transactionDetails,
      userWallets,
      dispatch,
      t,
      route.params,
      navigation,
    ]
  );

  const handleClose = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSetSenderData = useCallback((data: any) => {
    setSenderData((prev: any) => ({...prev, ...data}));
  }, []);

  const handleSetReceiverData = useCallback((data: any) => {
    setReceiverData((prev: any) => ({...prev, ...data}));
  }, []);

  const resolveStates: IMgResolveStates = useMemo(
    () => ({
      transactionDetails,
      beneficiaryDetails,
      isWU,
      senderData,
      receiverData,
      setSenderData: handleSetSenderData,
      setReceiverData: handleSetReceiverData,
      submitResolve,
      close: handleClose,
      activeStep,
      setActiveStep,
    }),
    [
      transactionDetails,
      beneficiaryDetails,
      isWU,
      senderData,
      receiverData,
      handleSetSenderData,
      handleSetReceiverData,
      submitResolve,
      handleClose,
      activeStep,
    ]
  );

  return {
    resolveStates,
  };
};

export default useController;

