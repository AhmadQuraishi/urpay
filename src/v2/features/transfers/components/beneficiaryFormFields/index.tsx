/**
 * BeneficiaryFormFields
 * Self-contained component: supports both regular fields and bank cascade fields.
 * - Regular fields: text input, enumerated dropdown, URL-based dropdown
 * - Bank fields: city, bank, district, branch with cascade
 */

import React from 'react';
import { View } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import useController from './useController';
import RegularFieldItem from './components/RegularFieldItem';
import MobileCountryCodeFieldItem from './components/MobileCountryCodeFieldItem';
import BankFieldItem from './components/BankFieldItem';
import BankExtraFields from './components/BankExtraFields';
import { BankExtraProvider } from './BankExtraContext';
import { styles } from './styles';
import type { BeneficiaryFormFieldsProps } from './types';

const BeneficiaryFormFields: React.FC<BeneficiaryFormFieldsProps> = ({
  fields,
  loading = false,
  countryCode,
  currencyCode,
  deliveryOption,
  disabledFieldNames = [],
}) => {
  const viewStyle = useStyle(styles);
  const {
    regularFields,
    bankFields,
    bankExtraFields,
    mobileCountryCodePair,
    hasRegularFields,
    hasBankFields,
    clearedVersions,
    disableBankFields,
    disabledExtraFieldNames,
    handleSearchResult,
    setIsIFSCActive,
    isIfscBankLookupLoading,
    setIsIfscBankLookupLoading,
  } = useController({ fields, countryCode, currencyCode, deliveryOption });

  if (!hasRegularFields && !hasBankFields && !mobileCountryCodePair) return null;

  const disabledSet = new Set(disabledFieldNames);

  return (
    <BankExtraProvider>
      <View style={viewStyle.container}>

        {bankFields.map((field, fieldIndex) => (
          <BankFieldItem
            key={`${field.fieldName}-${clearedVersions[field.fieldName] ?? 0}`}
            field={field}
            fieldIndex={fieldIndex}
            allFields={bankFields}
            countryCode={countryCode}
            currencyCode={currencyCode}
            deliveryOption={deliveryOption}
            disabled={disableBankFields || disabledSet.has(field.fieldName)}
            setIsIFSCActive={setIsIFSCActive}
            isIfscBankLookupLoading={isIfscBankLookupLoading}
          />
        ))}

        {regularFields.map((field) => (
          <RegularFieldItem
            key={field.fieldName}
            field={field}
            loading={loading}
            countryCode={countryCode}
            currencyCode={currencyCode}
            deliveryOption={deliveryOption}
            disabled={disabledSet.has(field.fieldName)}
          />
        ))}
        {mobileCountryCodePair && (
          <MobileCountryCodeFieldItem
            countryCodeField={mobileCountryCodePair.countryCodeField}
            walletNumberField={mobileCountryCodePair.walletNumberField}
            loading={loading}
            countryCode={countryCode}
            currencyCode={currencyCode}
            deliveryOption={deliveryOption}
            disabled={
              disabledSet.has(mobileCountryCodePair.countryCodeField.fieldName) ||
              disabledSet.has(mobileCountryCodePair.walletNumberField.fieldName)
            }
          />
        )}
        <BankExtraFields
          fields={bankExtraFields}
          countryCode={countryCode}
          currencyCode={currencyCode}
          deliveryOption={deliveryOption}
          disabledExtraFieldNames={disabledExtraFieldNames}
          onSearchResult={handleSearchResult}
          setIsIFSCActive={setIsIFSCActive}
          setIsIfscBankLookupLoading={setIsIfscBankLookupLoading}
        />
      </View>
    </BankExtraProvider>
  );
};

export default React.memo(BeneficiaryFormFields);
