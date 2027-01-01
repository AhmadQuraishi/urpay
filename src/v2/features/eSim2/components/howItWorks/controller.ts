import { useCallback, useEffect, useRef, useState } from 'react';
import { HowItWorksTabId } from './types';
import { DEFAULT_TAB_ID, HOW_IT_WORKS_TABS, getTabById } from './constants';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { FlatList } from 'react-native';

export const useHowItWorksController = () => {
  const bottomSheetRef = useRef<BottomSheetRef>(null);

  const [selectedTabId, setSelectedTabId] =
    useState<HowItWorksTabId>(DEFAULT_TAB_ID);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentTab = getTabById(selectedTabId);
  const steps = currentTab?.steps || [];
  const hasCarousel = currentTab?.hasCarousel ?? false;
  const totalSteps = steps.length;
  const isLastStep = currentStepIndex >= totalSteps - 1;

  const flatListRef = useRef<FlatList>(null);

  const onScrollToIndex = useCallback((index: number, animated = true) => {
    setCurrentStepIndex(index);
    flatListRef.current?.scrollToIndex({
      index,
      animated,
    });
  }, []);

  const open = useCallback(() => {
    setSelectedTabId(DEFAULT_TAB_ID);
    onScrollToIndex(0, false);
    bottomSheetRef.current?.open();
  }, []);

  const close = useCallback(() => {
    bottomSheetRef.current?.close();
  }, []);

  const handleTabChange = useCallback((tabId: HowItWorksTabId) => {
    setSelectedTabId(tabId);
    setCurrentStepIndex(0);
  }, []);

  const handleNext = useCallback(() => {
    if (isLastStep) {
      // Close bottom sheet on last step
      close();
    } else {
      // Scroll to next step
      const nextIndex = currentStepIndex + 1;
      onScrollToIndex(nextIndex);
    }
  }, [isLastStep, currentStepIndex, close]);

  const handleScrollEnd = useCallback((index: number) => {
    onScrollToIndex(index);
  }, []);

  const chipsList = HOW_IT_WORKS_TABS.map((tab) => ({
    label: tab.label,
    payload: tab.id,
  }));

  const initialTabIndex = HOW_IT_WORKS_TABS.findIndex(
    (tab) => tab.id === selectedTabId
  );

  return {
    bottomSheetRef,

    selectedTabId,
    currentStepIndex,

    currentTab,
    steps,
    hasCarousel,
    totalSteps,
    isLastStep,
    chipsList,
    initialTabIndex,
    flatListRef,

    open,
    close,
    handleTabChange,
    handleNext,
    handleScrollEnd,
    onScrollToIndex,
  };
};
