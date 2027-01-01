import React, { useContext, useEffect, useMemo, useState } from 'react';
import { MultiStepFlowContext } from 'src/components';
import { useSelector } from 'react-redux';
import { Field, useFormikContext } from 'formik';
import getTestId from 'src/util/getTestId';
import InputField from 'src/components/InputFieldsV2/textInput';
import styles from 'src/container/transfer/style';
import API from 'src/api';
import { useTranslation } from 'react-i18next';
import { Util } from 'src/util';
import { getUserDetails, getUserTierCode } from 'src/redux/redux.selectors';
import { useStyle } from 'src/Theme/useStyle';
import {
  checkIndonesiaCondition,
  VALIDATE_FULL_NAME,
  VALIDATE_FULL_NAME_INDONESIA,
} from 'src/container/transfer/utils';

// English letters (A–Z, a–z) and single space only; no double spaces, digits, or other symbols.
const ENGLISH_NAME_ONLY = '^(?!.*[ ]{2,})[a-zA-Z]+(?: [a-zA-Z]+)*$';
const ENGLISH_NAME_ONLY_OPTIONAL = `^$|${ENGLISH_NAME_ONLY}`;

export default ({ renderBangladeshRoutingCode = false }) => {
  const multiStepContext = useContext<any>(MultiStepFlowContext);
  const { t } = useTranslation();
  const { values, setFieldValue, validateForm } = useFormikContext<any>();
  const userDetails = useSelector(getUserDetails);

  const tierCode = useSelector(getUserTierCode);
  const isVisitor = tierCode === Util.Constants.TIER_CODES.VISITOR;

  const [nameOld, setNameOld] = useState(
    multiStepContext?.values?.beneficiaryDetails?.fullName
  );
  const [firstNameOld, setFirstNameOld] = useState(
    multiStepContext?.values?.beneficiaryDetails?.firstName
  );
  const [lastNameOld, setLastNameOld] = useState(
    multiStepContext?.values?.beneficiaryDetails?.lastName
  );
  const [middleNameOld, setMiddleNameOld] = useState(
    multiStepContext?.values?.beneficiaryDetails?.middleName
  );
  const [nickOld, setNickOld] = useState(
    multiStepContext?.values?.beneficiaryDetails?.nickName
  );

  useEffect(() => {
    setTimeout(validateForm);
  }, []);

  useEffect(() => {
    (async () => {
      if (multiStepContext?.values.toMySelf) {
        setNameOld(values?.fullName);
        setFirstNameOld(values?.firstName);
        setMiddleNameOld(values?.middleName);
        setLastNameOld(values?.lastName);
        setNickOld(values?.nickName);
        await Promise.all([
          setFieldValue('firstName', userDetails.nameEn?.firstName),
          setFieldValue('middleName', userDetails.nameEn?.fatherName),
          setFieldValue('lastName', userDetails.nameEn?.familyName),

          setFieldValue(
            'fullName',
            userDetails.nameEn?.fullName
              ?.replace(/\b\w\b/g, '') // remove single-character words
              ?.replace(/\s+/g, ' ') // collapse multiple spaces
              ?.trim(),
            true
          ),
          setFieldValue('nickName', '', true),
          // setTouched({fullName: true, nickName: true}, true),
        ]);
        await validateForm();
      } else {
        await Promise.all([
          setFieldValue('fullName', nameOld, false),
          setFieldValue('firstName', firstNameOld, false),
          setFieldValue('middleName', middleNameOld, false),
          setFieldValue('lastName', lastNameOld, false),
          setFieldValue('nickName', nickOld, false),
        ]);
        // setTouched({fullName: true, nickName: true}, true);
      }
    })();
  }, [multiStepContext?.values.toMySelf]);

  const staticFields = useMemo(
    () =>
      [
        ...(multiStepContext?.values.country?.countryCode === 'EGY' ||
          multiStepContext?.values.country?.countryCode === 'YEM'
          ? [
            {
              fieldType: 'string',
              isLov: false,
              label: t('IntTransfer.EgyBeneficiary.Label1'),
              lov: null,
              mandatory: true,
              maxLength: 40,
              minLength: 2,
              name: 'firstName',
              order: 1,
              placeholder: t('IntTransfer.EgyBeneficiary.Label1'),
              validation: ENGLISH_NAME_ONLY,
              visibility: 'REQ',
              disabled: isVisitor,
              inputTip: t('IntTransferNUI.BenefInfo.Hint1'),
              isPersistentTip: true,
            },
            {
              fieldType: 'string',
              isLov: false,
              label: t('IntTransfer.EgyBeneficiary.Label2'),
              lov: null,
              mandatory: true,
              maxLength: 40,
              minLength: 2,
              name: 'middleName',
              order: 1,
              placeholder: t('IntTransfer.EgyBeneficiary.Label2'),
              validation: ENGLISH_NAME_ONLY,
              visibility: 'REQ',
              disabled: isVisitor,
              inputTip: t('IntTransferNUI.BenefInfo.Hint2'),
              isPersistentTip: true,
            },
            {
              fieldType: 'string',
              isLov: false,
              label: t('IntTransfer.EgyBeneficiary.Label3'),
              lov: null,
              mandatory: true,
              maxLength: 40,
              minLength: 2,
              name: 'lastName',
              order: 1,
              placeholder: t('IntTransfer.EgyBeneficiary.Label3'),
              validation: ENGLISH_NAME_ONLY,
              visibility: 'REQ',
              disabled: isVisitor,
              inputTip: t('IntTransferNUI.BenefInfo.Hint3'),
              isPersistentTip: true,
            },
          ]
          : [
            {
              fieldType: 'string',
              isLov: false,
              label: t('IntTransfer.BenfDet.Label1'),
              lov: null,
              mandatory: true,
              name: 'fullName',
              order: 1,
              minLength: 2,
              maxLength: 50,
              placeholder: t('IntTransfer.BenfDet.Label1'),
              validation: checkIndonesiaCondition(
                multiStepContext.values?.country?.countryCode,
                multiStepContext.values.deliveryOption
              )
                ? VALIDATE_FULL_NAME_INDONESIA
                : VALIDATE_FULL_NAME,
              visibility: 'REQ',
              disabled: isVisitor,
              inputTip: t('IntTransferNUI.BenefInfo.Hint4'),
              isPersistentTip: true,
            },
          ]),

        {
          fieldType: 'string',
          isLov: false,
          label: t('IntTransfer.BenfDet.Label2'),
          lov: null,
          mandatory: false,
          maxLength: 25,
          minLength: 1,
          name: 'nickName',
          order: 24,
          placeholder: t('IntTransfer.BenfDet.Label2'),
          validation: ENGLISH_NAME_ONLY_OPTIONAL,
        },
        multiStepContext?.values.country?.countryCode === 'LBN' &&
        multiStepContext?.values.selectedMTO ===
        Util.Constants.TRANSFER_OPTIONS.TRANSFAST && {
          fieldType: 'string',
          isLov: false,
          label: t('IntTransfer.TransfastNum.Placeholder'),
          lov: null,
          mandatory: true,
          maxLength: 8,
          minLength: 1,
          name: 'mobile',
          placeholder: t('IntTransf,er.TransfastNum.Placeholder'),
          validation: '^[1-9]\\d{6,7}$',
          visibility: 'REQ',
        },
      ].filter((v) => !!v),
    [
      multiStepContext?.values.country?.countryCode,
      multiStepContext?.values.selectedMTO,
      t,
    ]
  );

  return staticFields.map((v) => (
    <StaticField
      key={v.name}
      multiStepContext={multiStepContext}
      field={v}
      renderBangladeshRoutingCode={renderBangladeshRoutingCode}
    />
  ));
};

const StaticField = ({
  field,
  renderBangladeshRoutingCode,
  multiStepContext,
}) => {
  const style = useStyle(styles);
  let autoFill =
    field.name === 'RECEIVERBANKIDENTIFIER' && renderBangladeshRoutingCode;
  const keyboardType =
    field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT ||
      field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC
      ? 'numeric'
      : 'default';

  const { t } = useTranslation();

  const validateDynamicField = (value) => {
    const reg = new RegExp(field.validation);
    let error = '';
    if (!reg.test(value)) {
      switch (field.name) {
        case 'fullName':
          error = t('errorCodes.E470030');
          break;
        case 'mobile':
          error = t('InTransfer.Length.ErrorMsg');
          break;
        default:
          error = t('InTrans.BinDet.ErrorMsg');
          break;
      }
    }
    if (!value && field.mandatory === true) {
      if (field.isLov) {
        error = t('beneficiaries.pleaseSelect');
      } else {
        error = t('beneficiaries.pleaseEnter');
      }
    }
    if (
      value &&
      (value.toString().length > field.maxLength ||
        value.toString().length < field.minLength)
    ) {
      error = t('beneficiaries.messages.35');
    }
    return error;
  };

  return (
    <Field
      {...getTestId('Field.56f39885-e2a5-419d-998b-8777cf3f7569')}
      name={`${field.name}`}
      label={field.label}
      keyboardType={keyboardType}
      component={InputField}
      placeholder={field.placeholder}
      validate={validateDynamicField}
      style={style.fieldStyle}
      value={
        autoFill ? multiStepContext.values.dynamicFormValues[field.name] : null
      }
      // onChange={handleTextChange}
      disabled={field.disabled || autoFill}
      maxLength={field.maxLength}
      inputTip={field.inputTip}
      isPersistentTip={field.isPersistentTip}
    // validationMessage={errorMessage}
    />
  );
};
