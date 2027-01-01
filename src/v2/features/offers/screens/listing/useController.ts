import { useState, useEffect, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from 'src/Theme/useTheme';
import { Offer, OfferCategory } from '../../types';
import { getFirebaseOffersList } from '../../api/offer';
import {
  sortOffersByDate,
  filterOffersByType,
  requestLocationPermission,
  getCurrentLocation,
  addCountsToCategories,
} from '../../utils/functions';
import { Util } from 'urpay/utils';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { ListViewRequest } from 'src/v2/components/organisms/screenListView';

const useController = () => {
  const { i18n } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();


  const [categories, setCategories] = useState<OfferCategory[]>([]);
  const [sortOption, setSortOption] = useState<string | undefined>();
  const [filterOption, setFilterOption] = useState<string | undefined>();
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [allOffers, setAllOffers] = useState<Offer[]>([]);
  const [version, setVersion] = useState<string>('');

  const initializeLocation = useCallback(async () => {
    const hasPermission = await requestLocationPermission();
    if (hasPermission) {
      await getCurrentLocation();
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      setCategoriesLoading(true);
      const response = Util.RemoteConfig.getOfferCategories();

      if (!response?.length) {
        setCategories([]);
        return;
      }
      const categoriesList = JSON.parse(response);

      const cats: OfferCategory[] = categoriesList
        .map((e: any) => ({
          label: i18n.language === 'ar' ? (e?.name_ar || e?.label) : (e?.name_en || e?.label),
          value: e?.name_en || e?.value,
          //icon: e?.icon || e?.val5,
          image_url: e?.image_url,
        }))
        .filter((cat: OfferCategory) => cat.label && cat.value); // Remove any invalid entries

      // Fetch all offers to calculate counts
      try {
        const offersResponse = await getFirebaseOffersList(undefined);
        if (Array.isArray(offersResponse) && offersResponse.length > 0) {
          setAllOffers(offersResponse);
          // Add counts to categories
          const categoriesWithCounts = addCountsToCategories(offersResponse, cats);
          setCategories(categoriesWithCounts);
          return;
        }
      } catch (offerError) {
        console.error('Failed to fetch offers for counts:', offerError);
      }

      // If fetching offers failed, set categories without counts
      setCategories(cats);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      setCategories([]);
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    initializeLocation();
    fetchCategories();
  }, [initializeLocation, fetchCategories]);

  // Fetch data function for ScreenWithListView
  const fetchDataForListView = useCallback(async (request?: ListViewRequest) => {
    try {
      // Use cached offers if available, otherwise fetch
      let offersData = allOffers.length > 0 ? allOffers : [];

      // If no cached data, fetch from API
      if (offersData.length === 0) {
        const response = await getFirebaseOffersList(undefined);
        offersData = Array.isArray(response) ? response : [];
        setAllOffers(offersData);
      }

      // Filter by selected category (client-side)
      if (request?.filter?.type) {
        const selectedCat = request?.filter?.type.trim().toLowerCase();

        // Special handling for "Other" category - show unmatched offers
        if (selectedCat === 'other') {
          const configuredCategories = new Set(
            categories.map(cat => cat.value.trim().toLowerCase()).filter(v => v !== 'other')
          );

          offersData = offersData.filter(offer => {
            const offerCat = offer.offerCategoryValue?.trim().toLowerCase();
            // Show offers that don't match any configured category
            return !offerCat || !configuredCategories.has(offerCat);
          });
        } else {
          // Normal category filtering
          offersData = offersData.filter(offer => {
            const offerCat = offer.offerCategoryValue?.trim().toLowerCase();
            return offerCat === selectedCat;
          });
        }
      }

      // Apply client-side filters
      if (filterOption) {
        offersData = filterOffersByType(offersData, filterOption);
      }

      // Apply sort
      if (sortOption === 'expiringsoon') {
        offersData = sortOffersByDate(offersData);
      }

      return {
        data: offersData,
        pagination: null,
      };
    } catch (error) {
      console.error('Failed to fetch offers:', error);
      return {
        data: [],
        pagination: { count: 0, offset: 0 },
      };
    }
  }, [filterOption, sortOption, allOffers]);



  const handleFilterPress = useCallback(() => {
    setShowFilterSheet(true);
  }, []);

  const handleApplyFilter = useCallback((sort?: string, filter?: string) => {
    setSortOption(sort);
    setFilterOption(filter);
    setShowFilterSheet(false);
    setVersion("" + new Date().getTime())
  }, []);

  const handleOfferPress = useCallback((offer: Offer) => {
    navigation.navigate(PrivateRoutes.OFFERS.OFFER_DETAILS, {
      offer,
    });
  }, [navigation]);

  const goBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // If no screen to go back to, navigate to dashboard
      navigation.navigate(PrivateRoutes.MAIN_TABS.DASHBOARD_HOME);
    }
  }, [navigation]);

  // Create chips list for filterProps
  const chipsList = useMemo(() => {
    const selectedStyle = {
      // ...chipStyle,
      backgroundColor: AppStylesV2.dark,
      borderColor: AppStylesV2.dark,
    };

    const unselectedStyle = {
      // ...chipStyle,
      backgroundColor: AppStylesV2.background_light,
      borderColor: AppStylesV2.border_default,
    };

    // Show skeleton chips while loading
    if (categoriesLoading) {
      return Array.from({ length: 4 }).map((_, index) => ({
        label: `skeleton-${index}`,
        payload: { type: null },
        style: unselectedStyle,
      }));
    }

    // Recompute counts against the currently applied filter, not the raw offer list
    const filteredOffers = filterOption
      ? filterOffersByType(allOffers, filterOption)
      : allOffers;
    const categoriesWithCounts = addCountsToCategories(filteredOffers, categories);

    const translatedAll = i18n.t('All.Tab');
    const allChip = {
        label: filteredOffers.length > 0
          ? translatedAll + ' • ' + filteredOffers.length
          : translatedAll,
        payload: { type: null },
        selectedIcon: {
          iconName: 'offersv2_percentagezigzag',
          iconColor: AppStylesV2.background_light,
        },
        unSelectedIcon: {
          iconName: 'offersv2_percentagezigzag',
          iconColor: AppStylesV2.neutrals_500,
        }
      }
      // style: !selectedCategory ? selectedStyle : unselectedStyle,

    const categoryChips = categoriesWithCounts.map((category) => {
      // Use count from category object (already calculated)
      const displayLabel = category.count && category.count > 0
        ? `${category.label} • ${category.count}`
        : category.label;

      return {
        label: displayLabel,
        payload: { type: category.value },
        selectedIcon: category.image_url
          ? {
            imageUrl: category.image_url,
            iconColor: AppStylesV2.background_light,
          }
          : undefined,
        unSelectedIcon: category.image_url
          ? {
            imageUrl: category.image_url,
            iconColor: AppStylesV2.neutrals_500,
          }
          : undefined
      };
    });

    return [allChip, ...categoryChips];
  }, [categories, categoriesLoading, allOffers, filterOption, i18n]);

  return {
    fetchDataForListView,
    categories,
    categoriesLoading,
    showFilterSheet,
    sortOption,
    filterOption,
    hasFiltersApplied: Boolean(sortOption || filterOption),
    chipsList,
    version,
    handleFilterPress,
    handleApplyFilter,
    handleOfferPress,
    setShowFilterSheet,
    goBack,
  };
};

export default useController;

