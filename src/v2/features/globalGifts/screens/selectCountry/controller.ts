// @ts-nocheck
import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';
import API from 'urpay/api';
import languageUtil from 'src/util/languageUtil';
import type {CountryItem} from 'src/util/types.remote-config';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  Section,
  ISectionListRequest,
  ISectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';

export interface IGlobalGiftsControllerProps {
  onSelectCountry?: (country: CountryItem) => void;
}

const getCountryName = (country: CountryItem): string =>
  languageUtil.GetCountryValue(country.code, country.name_en) ||
  country.name_en ||
  country.code;

const useController = ({onSelectCountry}: IGlobalGiftsControllerProps = {}) => {
  const navigation = useNavigation<any>();

  const loadCountries = useCallback(async (): Promise<CountryItem[]> => {
    let response;
    try {
      response = await API.API_Calls.GlobalGifts.getCountries();
    } catch {
      return [];
    }
    if (response.withError) {
      return [];
    }
    const mapped: CountryItem[] = (response.body?.data || []).map(
      (country) => ({
        id: country.id,
        code: country.iso_a2,
        name_en: country.name,
        name_ar: country.name,
      })
    );
    return mapped;
  }, []);

  const groupingFunction = useCallback(
    (data: CountryItem[]): Section<CountryItem>[] => {
      const sortedData = [...data].sort((a, b) =>
        getCountryName(a)
          .toUpperCase()
          .localeCompare(getCountryName(b).toUpperCase())
      );

      const groupedMap = new Map<string, CountryItem[]>();

      sortedData.forEach((country) => {
        const firstLetter = getCountryName(country).charAt(0).toUpperCase();
        if (!groupedMap.has(firstLetter)) {
          groupedMap.set(firstLetter, []);
        }
        groupedMap.get(firstLetter)!.push(country);
      });

      return Array.from(groupedMap.entries())
        .sort(([letterA], [letterB]) => letterA.localeCompare(letterB))
        .map(([letter, items], index) => ({
          title: letter,
          data: items,
          index,
        }));
    },
    []
  );

  const fetchData = useCallback(
    async (
      request: ISectionListRequest
    ): Promise<ISectionListResponse<CountryItem>> => {
      const allCountries = await loadCountries();
      let filtered = allCountries;

      if (request?.search) {
        const searched = languageUtil.SearchCountries(
          request.search,
          allCountries.map((country) => ({
            ...country,
            value: country.code,
            label: getCountryName(country),
          })),
          'value',
          'label'
        );

        filtered = searched
          .map((item: any) =>
            allCountries.find((country) => country.code === item.value)
          )
          .filter(Boolean) as CountryItem[];
      }

      return {
        pagination: {total: filtered.length},
        data: filtered,
      };
    },
    [loadCountries]
  );

  const handleSelectCountry = useCallback(
    (country: CountryItem) => {
      if (onSelectCountry) {
        onSelectCountry(country);
        return;
      }
      navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.MARKET, {country});
    },
    [navigation, onSelectCountry]
  );

  const onOrderHistoryPress = useCallback(() => {
    navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.ORDER_HISTORY);
  }, [navigation]);

  return {
    groupingFunction,
    fetchData,
    getCountryName,
    handleSelectCountry,
    onOrderHistoryPress,
  };
};

export default useController;
