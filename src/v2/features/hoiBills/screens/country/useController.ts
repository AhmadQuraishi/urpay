import {useCallback, useEffect, useState} from 'react';

import {useNavigation} from '@react-navigation/core';
import CountriesISO3 from 'country-iso-2-to-3';
import {useDispatch} from 'react-redux';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {Util} from 'src/util';
import {ICountryItem} from 'src/v2/components/templates/screens/screenWithCountries/types';
import {
  CountryItemType,
  HOIBillsNavigationProp,
} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

export const useHOIBillsCountryController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation<HOIBillsNavigationProp>();

  const [loading, setLoading] = useState(true);
  const [countries, setCountries] = useState<ICountryItem[]>([]);

  const getCountriesList = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.HOIBillsV2.getHoiUtilityCountries({
        limit: 150,
        offset: 0,
      });
      if (response.withError) {
        throw response;
      }
      let countriesList: ICountryItem[] = (response?.body.countries || []).map(
        (country: any) => {
          const isoCode = country.countryIsoCode || '';
          const iso3 = isoCode.length === 3 ? isoCode : CountriesISO3(isoCode);
          return {
            code: iso3,
            name: country.countryName,
            // TODO: The HOI Bills API only returns `countryName` (English).
            // Replace with dedicated AR/EN fields if the API is updated to
            // provide them, so that bilingual search works correctly.
            name_en: country.countryName,
            name_ar: country.countryName,
            icon: isoCode,
            countryIsoCode: isoCode,
            ...country,
          };
        }
      );
      countriesList = Util.Functions.Fil(countriesList);
      setCountries(countriesList);
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    getCountriesList();
  }, [getCountriesList]);

  const onCountrySelect = useCallback(
    (country: ICountryItem) => {
      const isoCode = country.countryIsoCode || country.icon || '';
      const iso3 = country.code;
      const countryItem: CountryItemType = {
        label: country.name,
        value: iso3,
        countryCode: isoCode,
        ...country,
      };
      navigation.navigate(PrivateRoutes.HOI_BILLS.PROVIDERS, {
        country: countryItem,
      });
    },
    [navigation]
  );

  return {loading, countries, onCountrySelect};
};
