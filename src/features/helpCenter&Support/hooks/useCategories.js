import {useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {
  getCases,
  getCategories,
} from 'src/database/firestore/managers/helpAndSupport';
import {mapIconAndColorsToCategory, sortAndFilterCases} from '../utils';
import {useIsFocused, useRoute} from '@react-navigation/core';
import {getGlobalState, getUserTierDetails} from 'urpay/redux/redux.selectors';

export const useCategories = (selectedCategoryId) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const userTier = useSelector(getUserTierDetails);
  const state = useSelector(getGlobalState);
  const {params} = useRoute();
  const isFocused = useIsFocused();
  const selectedCategory = useMemo(
    () =>
      !categories?.length
        ? params?.category
        : categories.find((cat) => cat.id === selectedCategoryId),
    [selectedCategoryId, categories, params?.category]
  );

  const fetchCategories = async () => {
    try {
      setLoading(true);
      let data = await getCategories();
      // filter
      data = sortAndFilterCases(data, userTier.code, state);
      // add colors and icons
      data = mapIconAndColorsToCategory(data);
      setCategories(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error('Categories Error from firebase ========> : ', error);
    }
  };

  const fetchCasesByRef = async () => {
    try {
      const docRef = selectedCategory?.documentRef;
      if (!docRef) return;
      setLoading(true);
      let data = await getCases(docRef);
      // filter
      data = sortAndFilterCases(data, userTier.code, state);
      setCategories(data);
      setLoading(false);
      return data;
    } catch (error) {
      setLoading(false);
      console.error('cases Error from firebase ========> : ', error);
    }
  };

  useEffect(() => {
    if (isFocused) {
      if (params?.category) fetchCasesByRef();
      else fetchCategories();
    }
  }, [params?.category, isFocused]);

  return {
    categories,
    loading,
    setLoading,
    fetchCasesByRef,
    fetchCategories,
    selectedCategory,
  };
};
