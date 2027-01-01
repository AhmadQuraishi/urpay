/**
 * Get static options from enumerated field
 */

import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import type {DropdownOption} from '../types';
import i18n from 'src/i18next/i18n';

const isTranslationKey = (str: string): boolean =>
  /^[a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z_][a-zA-Z0-9_]*)+$/.test(str);

export function getEnumeratedOptions(field: BeneficiaryField): DropdownOption[] {
  try {
    if (!field.enumeratedValues || !Array.isArray(field.enumeratedValues)) {
      return [];
    }

    const currentLang = i18n.language?.toLowerCase() || 'en';
    const isArabic = currentLang === 'ar' || currentLang.startsWith('ar');

    const sortedValues = [...field.enumeratedValues].sort((a: any, b: any) => {
      const aOrder = typeof a.displayOrder === 'number' ? a.displayOrder : 999;
      const bOrder = typeof b.displayOrder === 'number' ? b.displayOrder : 999;
      return aOrder - bOrder;
    });

    return sortedValues.map((item: any) => {
      if ('label' in item && 'value' in item && typeof item.label === 'string') {
        const translatedLabel = isTranslationKey(item.label)
          ? i18n.t(item.label)
          : item.label;
        return {...item, label: translatedLabel, value: String(item.value)};
      }

      const value = item.code || item.value;
      let label = isArabic ? item.nameAr || item.nameEn : item.nameEn || item.nameAr;
      if (label && typeof label === 'string' && isTranslationKey(label)) {
        label = i18n.t(label);
      }
      return {...item,label: label || value, value: String(value)};
    });
  } catch (error) {
    console.error('[getEnumeratedOptions] Error processing enumerated options:', error);
    return [];
  }
}
