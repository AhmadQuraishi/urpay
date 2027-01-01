import {Util} from 'src/util';
import {useEffect, useState} from 'react';
import remoteConfig from 'src/util/remoteConfig';
import { t } from 'i18next';

/**
 * Detects whether a code entered in the shared promo/referral field is a referral code.
 * Uses the remote-config `referralCodeValidation` regex as the single source of truth
 * (covers both the legacy `UR-...` format and the new `05` + 8-digit format).
 */
export const isReferralCode = (code?: string): boolean => {
  const trimmed = code?.trim() ?? '';
  if (!trimmed) {
    return false;
  }
  const referralRegex = Util.RemoteConfig.getRegexConfig()?.referralCodeValidation;
  if (!referralRegex) {
    return false;
  }
  try {
    return new RegExp(referralRegex).test(trimmed);
  } catch {
    return false;
  }
};

// Helper function for H2H beneficiary name fields validation
export function validateH2HBeneficiaryNameFields(fieldsObj: Record<string, string>): { error: string | null } {
  // Only for H2H flows
  const nameFields = ['firstName', 'middleName', 'lastName'];
  const combinedLength = nameFields
    .map((field) => fieldsObj[field])
    .filter((value) => typeof value === 'string' && value.length > 0)
    .join(' ').length;
  if (combinedLength > 60) {
    return { error: t('beneficiaries.creation.60Chr') };
  }
  return { error: null };
}

export const useAccountFieldValidationRegex = (countryCode: string) => {
  const [accountValidation, setAccountValidation] = useState<
    RegExp | undefined
  >();

  useEffect(() => {
    const fbRegexConfigs = Util.RemoteConfig.getRegexConfig();
    setAccountValidation(
      new RegExp(fbRegexConfigs[`${countryCode}accountNumberValidation`])
    );
  }, [countryCode]);

  return accountValidation;
};

export const getAccountFieldValidationRegex = (
  countryCode: string,
  serverRegex: string
) => {
  const fbRegexConfigs = Util.RemoteConfig.getRegexConfig();
  const fbKey = `${countryCode}accountNumberValidation`;
  const fbRegex = fbRegexConfigs[fbKey];
  const accountValidation = new RegExp(serverRegex || fbRegex);

  return accountValidation;
};

export const getRegexErrorCodeForWUWallet = (countryCode: string) => {
  const hasKey =
    remoteConfig.getInternationalBeneficiaryValidationConfig()?.WesternUnion?.[
      countryCode
    ]?.DIRECT_TO_ACCT?.['receiver.mobileNumber.phoneNumber']?.errorMessage;

  return hasKey
    ? hasKey
    : remoteConfig.getInternationalBeneficiaryValidationConfig()?.WesternUnion
        ?.default?.default?.['receiver.mobileNumber.phoneNumber']?.errorMessage;
};

export const getActiveDependentFields = (
  fields: any[],
  values: Record<string, any>
): Set<string> => {
  const activeFields = new Set<string>();
  fields.forEach((field) => {
    if (!field.conditions?.length) return;
    const selectedValue = values[field.name];
    if (!selectedValue) return;
    const selectedLabel =
      field.listValue?.find((item: any) => item.value === selectedValue)
        ?.label || selectedValue;
    field.conditions.forEach((condition: any) => {
      const matches = condition.valueList?.some(
        (v: any) => v.value === selectedLabel || v.value === selectedValue
      );
      if (matches && condition.dependentFieldList) {
        condition.dependentFieldList.forEach((dep: any) => {
          activeFields.add(dep.fieldName);
        });
      }
    });
  });
  return activeFields;
};
