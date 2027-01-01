import languageUtil from "urpay/utils/languageUtil";

export const findLabelKey = (option:any): string => {
  const searchNameKey = languageUtil.isRTL() ? 'nameAr' : 'nameEn';
  let keyName = Object.keys(option).find((key) => ['label', searchNameKey].includes(key));
  if(!keyName){
   keyName = Object.keys(option).find((key) => key.includes('name') || key.includes('label'));
  }
  return keyName || 'label';

}

export const findLabelValue = (option: unknown): string | undefined => {
  if (typeof option !== 'object' || option === null) {
    return undefined;
  }

  const optionObject = option as Record<string, unknown>;
  const optionWithMeta = {
    ...optionObject,
    ...(typeof optionObject.metaData === 'object' && optionObject.metaData !== null
      ? (optionObject.metaData as Record<string, unknown>)
      : {}),
  };

  const labelKey = findLabelKey(optionWithMeta);
  const labelValue = optionWithMeta[labelKey];

  return labelValue != null ? String(labelValue) : undefined;
};