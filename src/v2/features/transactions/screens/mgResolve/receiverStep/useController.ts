import {useCallback, useContext, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import {Util} from 'urpay/utils';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {
  FIELD_TYPES,
  VALIDATION_TYPES,
} from 'src/v2/components/organisms/formBuilder/constants';
import {MgResolveContext} from '../context';
import languageUtil from 'src/util/languageUtil';

const useController = () => {
  const {t} = useTranslation();
  const context = useContext(MgResolveContext);

  const formRef = useRef<any>(null);
  const [loading, setLoading] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  if (!context) {
    throw new Error('ReceiverInfoStep must be used within MgResolveContext');
  }

  const {
    receiverData,
    setReceiverData,
    beneficiaryDetails,
    isWU,
    submitResolve,
    transactionDetails,
    senderData,
  } = context;

  // Get receiver labels (matching old code)
  const receiverFirstNameLabel = useMemo(
    () => (isWU ? 'moneyGram.RevfirstName' : 'moneyGram.firstName'),
    [isWU]
  );
  const receiverLastNameLabel = useMemo(
    () => (isWU ? 'moneyGram.RevlastName' : 'moneyGram.lastName'),
    [isWU]
  );
  const receiverFatherNameLabel = useMemo(
    () => (isWU ? 'moneyGram.RevfatherName' : 'moneyGram.fatherName'),
    [isWU]
  );
  const receiverGrandFatherNameLabel = useMemo(
    () => (isWU ? 'moneyGram.RevgrandFatherName' : 'moneyGram.grandFatherName'),
    [isWU]
  );
  const receiverDOBLabel = useMemo(
    () => (isWU ? 'WesterenUnion.RevdateOfBirth' : 'moneyGram.dateOfBirth'),
    [isWU]
  );
  const receiverCitizenshipLabel = useMemo(
    () => (isWU ? 'WesterenUnion.RevCitizenship' : 'moneyGram.citizenship'),
    [isWU]
  );
  const receiverCOBLabel = useMemo(
    () =>
      isWU ? 'WesterenUnion.RevCountryOfBirth' : 'moneyGram.countryOfBirth',
    [isWU]
  );
  const receiverCityOBLabel = useMemo(
    () => (isWU ? 'WesterenUnion.RevCityOfBirth' : 'moneyGram.cityOfBirth'),
    [isWU]
  );
  const receiverOccupationLabel = useMemo(
    () => (isWU ? 'WesterenUnion.ReOccupation' : 'moneyGram.Occupation'),
    [isWU]
  );

  // Get occupation list
  const occupationList = useMemo(
    () =>
      isWU
        ? Util.Functions.getStrapiList('003')?.map((v: any) => ({
            value: v.val5,
            label: languageUtil.translate({
              en: v.name_en,
              ar: v.name_ar,
            }),
          }))
        : undefined,
    [isWU]
  );

  // Build form fields dynamically
  const buildFields = useMemo(() => {
    const fields: any[] = [];
    let order = 0;

    // First Name - only if not pre-populated
    if (!receiverData.receiverFirstName) {
      fields.push({
        name: 'firstName',
        label: {key: receiverFirstNameLabel},
        type: FIELD_TYPES.TEXT,
        placeholder: '',
        maxLength: 30,
        validation: [
          {
            type: VALIDATION_TYPES.REQUIRED,
            message: t('beneficiaries.messages.22'),
          },
          {
            type: VALIDATION_TYPES.PATTERN,
            pattern:
              transactionDetails?.beneficiaryDetails?.beneficiary
                ?.countryCode === 'IDN'
                ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
                : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
            message: t('general.messages.validValue'),
          },
        ],
        order: order++,
      });
    }

    // Father Name
    fields.push({
      name: 'fatherName',
      label: {key: receiverFatherNameLabel},
      type: FIELD_TYPES.TEXT,
      placeholder: '',
      maxLength: 30,
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
        {
          type: VALIDATION_TYPES.PATTERN,
          pattern:
            transactionDetails?.beneficiaryDetails?.beneficiary?.countryCode ===
            'IDN'
              ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
              : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
          message: t('general.messages.validValue'),
        },
      ],
      order: order++,
    });

    // Grand Father Name
    fields.push({
      name: 'grandFatherName',
      label: {key: receiverGrandFatherNameLabel},
      type: FIELD_TYPES.TEXT,
      placeholder: '',
      maxLength: 30,
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
        {
          type: VALIDATION_TYPES.PATTERN,
          pattern:
            transactionDetails?.beneficiaryDetails?.beneficiary?.countryCode ===
            'IDN'
              ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
              : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
          message: t('general.messages.validValue'),
        },
      ],
      order: order++,
    });

    // Last Name - only if not pre-populated
    if (!receiverData.receiverLastName) {
      fields.push({
        name: 'lastName',
        label: {key: receiverLastNameLabel},
        type: FIELD_TYPES.TEXT,
        placeholder: '',
        maxLength: 30,
        validation: [
          {
            type: VALIDATION_TYPES.REQUIRED,
            message: t('beneficiaries.messages.22'),
          },
          {
            type: VALIDATION_TYPES.PATTERN,
            pattern:
              transactionDetails?.beneficiaryDetails?.beneficiary
                ?.countryCode === 'IDN'
                ? '^$|^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$'
                : '^[a-zA-Z][a-zA-Z`\\-\\. ]{0,29}$',
            message: t('general.messages.validValue'),
          },
        ],
        order: order++,
      });
    }

    // Mobile - only for MoneyGram (not WU)
    if (!isWU) {
      fields.push({
        name: 'mobile',
        label: {key: 'general.mobile'},
        type: FIELD_TYPES.TEXT, // Changed from PHONE - no code/value selector
        placeholder: '',
        validation: [
          {
            type: VALIDATION_TYPES.REQUIRED,
            message: t('beneficiaries.messages.22'),
          },
          {
            type: VALIDATION_TYPES.PATTERN,
            pattern: '^[0-9]{5,18}$',
            message: t('general.messages.validValue'),
          },
        ],
        order: order++,
      });
    }

    // Occupation
    fields.push({
      name: 'occupation',
      label: {key: receiverOccupationLabel},
      type: FIELD_TYPES.SELECT,
      placeholder: '',
      modalTitle: t('moneyGram.Occupation'),
      options: occupationList || Util.Constants.OCCUPATIONS,
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
      ],
      order: order++,
    });

    // Citizenship
    fields.push({
      name: 'citizenship',
      label: {key: receiverCitizenshipLabel},
      type: FIELD_TYPES.SELECT,
      placeholder: '',
      modalTitle: t('moneyGram.citizenship'),
      options: Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.map(
        (item: any) => ({
          label: item.label,
          value: item.value,
        })
      ),
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
      ],
      order: order++,
    });

    // Country of Birth
    fields.push({
      name: 'countryOfBirth',
      label: {key: receiverCOBLabel},
      type: FIELD_TYPES.SELECT,
      placeholder: '',
      modalTitle: t('moneyGram.countryOfBirth'),
      options: Util.Constants.CETIZENSHIP_MONEYGRAM_RESOLVE.map(
        (item: any) => ({
          label: item.label,
          value: item.value,
        })
      ),
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
      ],
      order: order++,
    });

    // City of Birth
    fields.push({
      name: 'cityOfBirth',
      label: {key: receiverCityOBLabel},
      type: FIELD_TYPES.TEXT,
      placeholder: '',
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
        {
          type: VALIDATION_TYPES.PATTERN,
          pattern: '^[a-zA-Z]{0,50}$',
          message: t('general.messages.validValue'),
        },
      ],
      order: order++,
    });

    // Address - only for WU
    if (isWU) {
      fields.push({
        name: 'address',
        label: {key: 'WesterenUnion.Revaddress'},
        type: FIELD_TYPES.TEXT,
        placeholder: '',
        validation: [
          {
            type: VALIDATION_TYPES.REQUIRED,
            message: t('beneficiaries.messages.22'),
          },
        ],
        order: order++,
      });
    }

    // Purpose of Transaction
    fields.push({
      name: 'purposeOfTransaction',
      label: {key: 'moneyGram.PurposeOfTrans'},
      type: FIELD_TYPES.SELECT,
      placeholder: '',
      modalTitle: t('moneyGram.PurposeOfTrans'),
      options: isWU
        ? Util.Constants.WESTERN_UNION_PURPOSE_OF_TRANSFER
        : Util.Constants.MONEY_GRAM_PURPOSE_OF_TRANSFER,
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
      ],
      order: order++,
    });

    // Relationship - only if not pre-populated
    if (!senderData.senderReceiverRelationship) {
      fields.push({
        name: 'relationship',
        label: {key: 'beneficiaries.relationsShip'},
        type: FIELD_TYPES.SELECT,
        placeholder: '',
        modalTitle: t('beneficiaries.relationsShip'),
        options: Util.Constants.MONEYGRAM_RELATIONSHIP,
        validation: [
          {
            type: VALIDATION_TYPES.REQUIRED,
            message: t('beneficiaries.messages.22'),
          },
        ],
        order: order++,
      });
    }

    // Date of Birth
    fields.push({
      name: 'dateOfBirth',
      label: {key: receiverDOBLabel},
      type: FIELD_TYPES.DATE,
      placeholder: '',
      validation: [
        {
          type: VALIDATION_TYPES.REQUIRED,
          message: t('beneficiaries.messages.22'),
        },
        {
          type: VALIDATION_TYPES.MAX_DATE,
          value: moment()
            .subtract(15, 'years')
            .locale('en')
            .format('YYYY-MM-DD'),
          message: t('IntTransfer.Under15.ErrorMsg1'),
        },
      ],
      order: order++,
    });

    return fields;
  }, [
    receiverData,
    isWU,
    occupationList,
    transactionDetails,
    senderData,
    t,
    receiverFirstNameLabel,
    receiverLastNameLabel,
    receiverFatherNameLabel,
    receiverGrandFatherNameLabel,
    receiverDOBLabel,
    receiverCitizenshipLabel,
    receiverCOBLabel,
    receiverCityOBLabel,
    receiverOccupationLabel,
  ]);

  // Form configuration
  const formConfig: FormConfig = useMemo(
    () => ({
      id: 'mgResolveReceiverForm',
      sections: [
        {
          name: 'receiverInfo',
          order: 0,
          fields: buildFields,
        },
      ],
    }),
    [t, buildFields]
  );

  // Initial values
  const initialValues = useMemo(
    () => ({
      firstName: beneficiaryDetails?.firstName || '',
      fatherName:
        beneficiaryDetails?.fatherName || receiverData.receiverFatherName || '',
      grandFatherName:
        beneficiaryDetails?.grandFatherName ||
        receiverData.receiverGrandFatherName ||
        '',
      lastName:
        beneficiaryDetails?.lastName || receiverData.receiverLastName || '',
      mobile: beneficiaryDetails?.mobile || receiverData.receiverMobile || '',
      occupation:
        beneficiaryDetails?.moneyGram?.occupation ||
        receiverData.receiverOccupation ||
        '',
      citizenship:
        beneficiaryDetails?.citizenship ||
        receiverData.receiverCitizenship ||
        '',
      countryOfBirth:
        beneficiaryDetails?.countryOfBirth ||
        receiverData.receiverCountryOfBirth ||
        '',
      cityOfBirth:
        beneficiaryDetails?.city || receiverData.receiverCityOfBirth || '',
      address:
        beneficiaryDetails?.address || receiverData.receiverAddress || '',
      purposeOfTransaction:
        (!isWU && beneficiaryDetails?.moneyGram?.purposeOfTransaction
          ? Object.values(beneficiaryDetails.moneyGram.purposeOfTransaction)[0]
          : receiverData.purposeOfTransaction) || '',
      relationship:
        beneficiaryDetails?.relationship ||
        senderData.senderReceiverRelationship ||
        '',
      dateOfBirth: beneficiaryDetails?.dob
        ? moment(beneficiaryDetails.dob).toDate()
        : receiverData.receiverDateOfBirth
          ? moment(receiverData.receiverDateOfBirth).toDate()
          : '',
    }),
    [beneficiaryDetails, receiverData, isWU, senderData]
  );

  // Handle form submission
  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        setLoading(true);

        const dataToSend = {
          receiverAddress: values.address,
          receiverCitizenship: values.citizenship,
          receiverCityOfBirth: values.cityOfBirth,
          receiverCountryOfBirth: values.countryOfBirth,
          receiverDateOfBirth: moment(values.dateOfBirth)
            .locale('en')
            .format('YYYY-MM-DD'),
          receiverFatherName: values.fatherName,
          receiverGrandFatherName: values.grandFatherName,
          receiverFirstName: receiverData.receiverFirstName || values.firstName,
          receiverLastName: receiverData.receiverLastName || values.lastName,
          receiverMobile: values.mobile,
          receiverOccupation: values.occupation,
          purposeOfTransaction: values.purposeOfTransaction,
          senderReceiverRelationship:
            senderData.senderReceiverRelationship || values.relationship,
        };

        setReceiverData(dataToSend);
        await submitResolve(dataToSend);
      } catch (error) {
        console.error('Error submitting receiver form:', error);
      } finally {
        setLoading(false);
      }
    },
    [receiverData, senderData, setReceiverData, submitResolve]
  );

  return {
    formConfig,
    initialValues,
    formRef,
    handleSubmit,
    isFormValid,
    setIsFormValid,
    loading,
  };
};

export default useController;
