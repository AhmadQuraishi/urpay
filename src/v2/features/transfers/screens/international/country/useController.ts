// @ts-nocheck
import {useCallback, useEffect, useState, useMemo} from 'react';
import {transferService} from 'src/v2/features/transfers/business';
import type {ICountry} from 'src/v2/features/transfers/business/types';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {Section} from 'src/v2/components/organisms/screenSectionList';
import {
  ISectionListRequest,
  ISectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import languageUtil from 'src/util/languageUtil';

export interface IUseCountryControllerProps {
  selectedCountry?: {countryCode: string};
  onSelectCountry: (country: {countryCode: string}) => void;
  loading?: boolean;
}

export const useController = ({
  selectedCountry,
  onSelectCountry,
  loading: externalLoading = false,
}: IUseCountryControllerProps) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [countries, setCountries] = useState<ICountry[]>([]);

  // Grouping function: Alphabetical by first letter
  const groupingFunction = useCallback(
    (data: ICountry[]): Section<ICountry>[] => {
      // Sort countries alphabetically by name
      const sortedData = [...data].sort((a, b) => {
        const nameA = (
          a.countryNameEn ||
          a.countryName ||
          a.countryCode
        ).toUpperCase();
        const nameB = (
          b.countryNameEn ||
          b.countryName ||
          b.countryCode
        ).toUpperCase();
        return nameA.localeCompare(nameB);
      });

      // Group by first letter
      const groupedMap = new Map<string, ICountry[]>();

      sortedData.forEach((country) => {
        const countryName =
          country.countryNameEn || country.countryName || country.countryCode;
        const firstLetter = countryName.charAt(0).toUpperCase();

        if (!groupedMap.has(firstLetter)) {
          groupedMap.set(firstLetter, []);
        }
        groupedMap.get(firstLetter)!.push(country);
      });

      // Convert map to sections array and sort by letter
      const sections: Section<ICountry>[] = Array.from(groupedMap.entries())
        .sort(([letterA], [letterB]) => letterA.localeCompare(letterB))
        .map(([letter, countries]) => ({
          title: letter,
          data: countries,
        }));

      return sections;
    },
    []
  );

  // Fetch data function for ScreenWithSectionList
  const fetchData = useCallback(
    async (
      request: ISectionListRequest
    ): Promise<ISectionListResponse<ICountry>> => {
      try {
        setLoading(true);

        // Fetch countries if not already loaded
        let countriesToFilter = countries;
        let total = 0;
        if (countries.length === 0) {
          const {countries: countriesList, count} =
            await transferService.getCountries();
          setCountries(countriesList);
          countriesToFilter = countriesList;
          total = count;
        }

        let filteredCountries = [...countriesToFilter];

        // Apply search filter using languageUtil.SearchCountries
        if (request.search) {
          // Transform countries to format expected by SearchCountries
          // It expects objects with 'value' (countryCode) and 'label' (countryName) fields
          const transformedCountries = countriesToFilter.map((country) => ({
            value: country.countryCode,
            label:
              country.countryNameEn ||
              country.countryName ||
              country.countryCode,
            ...country, // Keep original country data
          }));

          // Use SearchCountries function
          const searchedCountries = languageUtil.SearchCountries(
            request.search,
            transformedCountries,
            'value', // codeField: countryCode
            'label' // defaultField: countryName
          );

          // Extract original country objects from search results
          filteredCountries = searchedCountries
            .map((item: any) => {
              // Find original country object
              return (
                countriesToFilter.find((c) => c.countryCode === item.value) ||
                item
              );
            })
            .filter(Boolean);
        }

        return {
          pagination: {
            total: total,
          },
          data: filteredCountries,
        };
      } catch (error: any) {
        console.error('Error fetching countries:', error);
        const errorMessage = API.getErrorMessage(
          error?.errorCode || 'UNKNOWN_ERROR',
          error
        );
        dispatch(SetToast(errorMessage, 'danger'));
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [countries, dispatch]
  );

  return {
    countries,
    isLoading: externalLoading || loading,
    fetchData,
    groupingFunction,
  };
};
