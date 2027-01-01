import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/core';
import {useCallback, useEffect, useState} from 'react';
import {useCategories} from 'src/features/helpCenter&Support/hooks';
import {getNextRoute} from '../../utils';

export const useController = () => {
  const {params} = useRoute();
  console.log('🚀 ~ useController ~ params:', params);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [isMore, setIsMore] = useState(false);
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const {
    categories,
    loading,
    fetchCasesByRef,
    fetchCategories,
    selectedCategory,
  } = useCategories(selectedCategoryId);

  const _next = useCallback(async () => {
    let cases = [];
    if (selectedCategory) {
      cases = await fetchCasesByRef();
    }
    if (selectedCategory && !cases?.length) {
      const nextRoute = await getNextRoute(selectedCategory, false);
      navigation.navigate(nextRoute.screen, nextRoute.params);
    } else {
      setIsMore(true);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (isFocused) {
      setIsMore(false);
    }
  }, [isFocused]);

  // Safety: if no param category and we still don't have categories, trigger a fetch
  useEffect(() => {
    if (
      !params?.category &&
      !loading &&
      (!categories || categories.length === 0)
    ) {
      fetchCategories();
    }
  }, [params?.category, loading, categories?.length, params]);

  const _goBack = () => {
    if (params?.category) {
      // If you came from params, always go back
      navigation.goBack();
    } else if (selectedCategoryId) {
      // If a category is selected (i.e., you are viewing cases), go back to categories
      setSelectedCategoryId(null);
      setIsMore(false);
      fetchCategories();
    } else {
      navigation.goBack();
    }
  };

  return {
    setSelectedCategoryId,
    selectedCategoryId,
    selectedCategory,
    categories,
    loading,
    goBack: _goBack,
    next: _next,
    isCaseSelection: !!params?.category,
    isMoreCaseSelection: isMore,
  };
};
