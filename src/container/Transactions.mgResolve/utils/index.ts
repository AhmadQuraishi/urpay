import {useTranslation} from 'react-i18next';

export const UNEMPLOYMENT_LABEL = 'Unemployed/ Homemaker';
export const UNEMPLOYMENT_LABEL_VAL5 = '67';

export const useReceiverLabels = (isWU, isTF) => {
  const {t} = useTranslation();
  if (isWU || isTF) {
    return [
      t('moneyGram.RevfirstName'),
      t('moneyGram.RevlastName'),
      t('moneyGram.RevfatherName'),
      t('moneyGram.RevgrandFatherName'),
      t('WesterenUnion.RevdateOfBirth'),
      t('WesterenUnion.RevCitizenship'),
      t('WesterenUnion.RevCountryOfBirth'),
      t('WesterenUnion.RevCityOfBirth'),
      t('WesterenUnion.ReOccupation'),
    ];
  } else {
    return [
      t('moneyGram.firstName'),
      t('moneyGram.lastName'),
      t('moneyGram.fatherName'),
      t('moneyGram.grandFatherName'),
      t('moneyGram.dateOfBirth'),
      t('moneyGram.citizenship'),
      t('moneyGram.countryOfBirth'),
      t('moneyGram.cityOfBirth'),
      t('moneyGram.Occupation'),
    ];
  }
};

export const useSenderLabels = (isWU, isTF) => {
  const {t} = useTranslation();
  if (isWU || isTF) {
    return [
      t('WesterenUnion.SeCitizenship'),
      t('WesterenUnion.SeCityOfBirth'),
      t('WesterenUnion.SeCountryOfBirth'),
      t('WesterenUnion.SeDateOfBirth'),
      t('WesterenUnion.SefirstName'),
      t('WesterenUnion.SeGrandfatherName'),
      t('WesterenUnion.SeOccupation'),
    ];
  } else {
    return [
      t('moneyGram.citizenship'),
      t('moneyGram.cityOfBirth'),
      t('moneyGram.countryOfBirth'),
      t('moneyGram.dateOfBirth'),
      t('moneyGram.fatherName'),
      t('moneyGram.grandFatherName'),
      t('moneyGram.Occupation'),
    ];
  }
};
