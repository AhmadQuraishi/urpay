import {useMemo, useCallback, useRef} from 'react';
import {useCategories, useFAQs} from 'src/features/helpCenter&Support/hooks';
import {getFAQsFilterTags} from 'src/features/helpCenter&Support/utils';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {useNavigation} from '@react-navigation/native';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {HELP_CENTER_ROUTES} from 'src/v2/features/helpCenter/routes/constants';

const ALL_CATEGORY_ID = 'all';

const useController = () => {
  const {categories, loading: categoriesLoading} = useCategories();
  const {FAQs, loading: faqsLoading} = useFAQs();
  const navigation = useNavigation<any>();

  // Version changes when FAQs data loads to trigger refetch
  const version = useMemo(() => String(FAQs?.length || 0), [FAQs]);

  // Create filter tabs from categories
  const tabs = useMemo(() => getFAQsFilterTags(categories), [categories]);

  // Convert tabs to chips format for filter header
  const categoryChips = useMemo(() => {
    return tabs
      .filter(
        (tab: any) =>
          tab.text !== undefined && tab.text !== null && tab.text !== ''
      )
      .map((tab: any, index: number) => ({
        label: tab.text,
        value: tab.id || '',
        payload: index === 0 ? ALL_CATEGORY_ID : tab.id,
      }));
  }, [tabs]);

  // fetchData function for ScreenWithListView
  const fetchFAQs = useCallback(
    async (request: ListViewRequest): Promise<ListViewResponse<any>> => {
      const filter = request.filter;

      // Filter FAQs based on category
      // If filter is undefined/null or ALL_CATEGORY_ID, show all FAQs
      let filteredData = FAQs || [];
      if (filter && filter !== ALL_CATEGORY_ID) {
        filteredData = (FAQs || []).filter(
          (faq: any) => faq.category === filter
        );
      }

      // No pagination needed for FAQs (loaded all at once)
      return {
        data: filteredData,
        pagination: null,
      };
    },
    [FAQs]
  );

  const handleContactUsPress = useCallback(() => {
    navigation.navigate(PrivateRoutes.HELP_CENTER, {
      screen: HELP_CENTER_ROUTES.contactUs,
    });
  }, [navigation]);

  return {
    categoryChips,
    fetchFAQs,
    loading: categoriesLoading || faqsLoading,
    version,
    handleContactUsPress,
  };
};

export default useController;
