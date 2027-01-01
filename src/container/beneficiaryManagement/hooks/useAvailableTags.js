import getTestId from 'urpay/utils/getTestId';
import {useTranslation} from 'react-i18next';
import {useMemo} from 'react';

const useAvailableTags = () => {
  const {t} = useTranslation();

  const availableTags = useMemo(
    () => ({
      ALL: t('All.Filter'),
      URPAY: t('Urpay.Filter'),
      LOCAL: t('Local.Filter'),
      INTERNATIONAL: t('International.Filter'),
    }),
    []
  );

  return availableTags;
};
export default useAvailableTags;
