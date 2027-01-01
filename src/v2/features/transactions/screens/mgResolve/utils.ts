import {useTranslation} from 'react-i18next';

export const UNEMPLOYMENT_LABEL = 'Unemployed';
export const UNEMPLOYMENT_LABEL_VAL5 = '99';

export const useSenderLabels = (isWU: boolean) => {
  const {t} = useTranslation();

  return [
    isWU ? t('WesterenUnion.Sendercitizenship') : t('moneyGram.citizenship'),
    isWU ? t('WesterenUnion.SenderCityOB') : t('moneyGram.cityOfBirth'),
    isWU ? t('WesterenUnion.SenderCOB') : t('moneyGram.countryOfBirth'),
    isWU ? t('WesterenUnion.SenderDOB') : t('moneyGram.dateOfBirth'),
    isWU ? t('WesterenUnion.MiddleName') : t('moneyGram.fatherName'),
    isWU ? t('WesterenUnion.ThirdName') : t('moneyGram.grandFatherName'),
    isWU ? t('WesterenUnion.Occupation') : t('moneyGram.Occupation'),
  ];
};

export const useReceiverLabels = (isWU: boolean) => {
  const {t} = useTranslation();

  return [
    t('moneyGram.firstName'),
    t('moneyGram.lastName'),
    isWU ? t('WesterenUnion.MiddleName') : t('moneyGram.fatherName'),
    isWU ? t('WesterenUnion.ThirdName') : t('moneyGram.grandFatherName'),
    isWU ? t('WesterenUnion.ReceiverDOB') : t('moneyGram.dateOfBirth'),
    isWU ? t('WesterenUnion.Receivercitizenship') : t('moneyGram.citizenship'),
    isWU ? t('WesterenUnion.ReceiverCOB') : t('moneyGram.countryOfBirth'),
    isWU ? t('WesterenUnion.ReceiverCityOB') : t('moneyGram.cityOfBirth'),
    isWU ? t('WesterenUnion.ReceiverOccupation') : t('moneyGram.Occupation'),
  ];
};

