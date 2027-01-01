import {useCallback, useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {getCountryList, getRegionsList} from '../../api';
import {
  ESimCountryType,
  ESimRegionType,
  ESimPackageType,
  ESimGlobalPlaceholderType,
} from '../../types';
import {groupItemsAlphabetically, getLocalizedName} from '../../utils';
import {Section} from 'src/v2/components/organisms/screenSectionList/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import languageUtil from 'src/util/languageUtil';

export type FilterType = 'country' | 'region' | 'global';
export type ListItemType =
  | ESimCountryType
  | ESimRegionType
  | ESimPackageType
  | ESimGlobalPlaceholderType;

interface UseControllerParams {
  initialFilter?: FilterType;
}

// Helper to get key for grouping
const getKey = (item: ListItemType) => {
  if ('countryCode' in item) return (item as ESimCountryType).countryCode;
  if ('regionCode' in item) return (item as ESimRegionType).regionCode;
  return (item as any).packageCode || Math.random().toString();
};

export const useController = ({initialFilter}: UseControllerParams = {}) => {
  const navigation = useNavigation<any>();

  const [selectedFilter, setSelectedFilter] = useState<FilterType>(
    initialFilter ?? 'country'
  );
  const [loading, setLoading] = useState(true);

  // Consolidated Data Cache
  const [cache, setCache] = useState<{
    country: ESimCountryType[];
    region: ESimRegionType[];
    global: any[];
  }>({
    country: [],
    region: [],
    global: [
      {
        packageCode: 'global-item',
        packageName: 'Global.Button',
        isGlobalPlaceholder: true,
      },
    ],
  });

  const handleFilterPress = useCallback((payload: any) => {
    if (payload?.type) setSelectedFilter(payload.type);
  }, []);

  const fetchCountries = async () => {
    if (cache.country.length > 0) return cache.country;
    const res = await getCountryList({pageSize: 250});
    if (!res.withError) {
      const list = res.body?.data.items || [];
      setCache((prev) => ({...prev, country: list}));
      return list;
    }
    return [];
  };

  const fetchRegions = async () => {
    if (cache.region.length > 0) return cache.region;
    const res = await getRegionsList({pageSize: 50});
    if (!res.withError) {
      const list = (res.body?.data.items || []).filter(
        (r) => r.regionCode?.toLowerCase() !== 'gb'
      );
      setCache((prev) => ({...prev, region: list}));
      return list;
    }
    return [];
  };

  const fetchData = useCallback(
    async (request?: any): Promise<any> => {
      const filterType = request?.filter?.type ?? selectedFilter;
      const searchTerm = request?.search?.toLowerCase();
      let data: ListItemType[] = [];

      try {
        setLoading(true);
        if (filterType === 'country') {
          data = await fetchCountries();
        } else if (filterType === 'region') {
          data = await fetchRegions();
        } else if (filterType === 'global') {
          data = cache.global;
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }

      // Search Filter
      if (searchTerm && filterType !== 'global') {
        if (filterType === 'country') {
          data = languageUtil.SearchCountries(
            searchTerm,
            data,
            'countryCode',
            'countryName'
          ) as ListItemType[];
        } else if (filterType === 'region') {
          data = languageUtil.SearchCountries(
            searchTerm,
            data,
            'regionCode',
            'regionName'
          ) as ListItemType[];
        }
      }

      return {
        data,
        pagination: {count: data.length, offset: 0, total: data.length},
      };
    },
    [selectedFilter, cache]
  );

  const groupingFunction = useCallback(
    (data: ListItemType[]): Section<ListItemType>[] => {
      if (!data?.length) return [];
      if (selectedFilter === 'global') return [{title: '', data, index: 0}];

      return groupItemsAlphabetically(data, getLocalizedName, getKey).map(
        (section) => ({
          title: section.title,
          data: section.data,
          index: 0,
        })
      );
    },
    [selectedFilter]
  );

  const handleItemPress = useCallback(
    (item: ListItemType & {isGlobalPlaceholder?: boolean}) => {
      if (item.isGlobalPlaceholder) {
        navigation.navigate(PrivateRoutes.ESIM2.PACKAGE_SELECTOR, {
          isGlobal: true,
          screenTitle: 'Global.Button',
        });
        return;
      }

      if ('countryCode' in item) {
        const {countryCode, countryName} = item as ESimCountryType;
        navigation.navigate(PrivateRoutes.ESIM2.PACKAGE_SELECTOR, {
          countryCode,
          countryName,
          screenTitle: countryName,
        });
      } else if ('regionCode' in item) {
        const {regionCode, regionName} = item as ESimRegionType;
        navigation.navigate(PrivateRoutes.ESIM2.PACKAGE_SELECTOR, {
          regionCode,
          screenTitle: regionName,
        });
      }
    },
    [navigation]
  );

  const chipsList = useMemo(
    () => [
      {label: {key: 'Country.Tab'}, payload: {type: 'country'}},
      {label: {key: 'Region.Tab'}, payload: {type: 'region'}},
      {label: {key: 'Global.Tab'}, payload: {type: 'global'}},
    ],
    []
  );

  return {
    chipsList,
    selectedFilter,
    loading,
    handleFilterPress,
    fetchData,
    groupingFunction,
    handleItemPress,
  };
};

export default useController;
