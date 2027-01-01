import { ValidationRule } from 'src/v2/components/organisms/formBuilder/types.ts';

export enum AddressField {
  BuildingNo = 'buildingNo',
  UnitNo = 'unitNO',
  AdditionalNo = 'additionalNo',
  StreetName = 'streetName',
  District = 'district',
  City = 'city',
  PostalCode = 'postalCode',
}

export const ADDRESS_FIELD_VALIDATION: Partial<
  Record<AddressField, ValidationRule[]>
> = {
  [AddressField.BuildingNo]: [
    {
      type: 'pattern',
      pattern: '^\\d{4}$',
      message: { key: 'profile.messages.15' },
    },
  ],
  [AddressField.UnitNo]: [
    {
      type: 'pattern',
      pattern: '^\\d{1,10}$',
      message: { key: 'profile.messages.16' },
    },
  ],
  [AddressField.AdditionalNo]: [
    {
      type: 'pattern',
      pattern: '^\\d{4}$',
      message: { key: 'profile.messages.17' },
    },
  ],
  [AddressField.StreetName]: [
    { type: 'minLength', value: 1, message: { key: 'profile.messages.18' } },
    { type: 'maxLength', value: 35, message: { key: 'profile.messages.18' } },
  ],
  [AddressField.District]: [
    { type: 'minLength', value: 1, message: { key: 'profile.messages.19' } },
    { type: 'maxLength', value: 35, message: { key: 'profile.messages.19' } },
  ],
  [AddressField.PostalCode]: [
    {
      type: 'pattern',
      pattern: '^\\d{5}$',
      message: { key: 'profile.messages.21' },
    },
  ],
};
