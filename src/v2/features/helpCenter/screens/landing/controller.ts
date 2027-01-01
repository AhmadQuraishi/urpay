import {useState, useEffect, useMemo, useCallback} from 'react';
import {useNavigation} from '@react-navigation/native';
import {Linking} from 'react-native';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {useCategories, useFAQs} from 'src/features/helpCenter&Support/hooks';
import {getFAQsFilterTags} from 'src/features/helpCenter&Support/utils';
import {HELP_CENTER_ROUTES} from '../../routes/constants';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {CALL_CUSTOMER_CARE} from 'src/features/helpCenter&Support/constants';

const useController = () => {
  const navigation = useNavigation<any>();
  const {categories, loading: categoriesLoading} = useCategories();
  const {FAQs, loading: faqsLoading} = useFAQs();

  const [activeTab, setActiveTab] = useState(0);
  const [filteredFAQs, setFilteredFAQs] = useState<any[]>([]);
  const [isFraudModalVisible, setIsFraudModalVisible] = useState(false);

  const phoneNumbers = useMemo(
    () => ({
      fromSaudi: CALL_CUSTOMER_CARE.FROM_SAUDI(),
      fromOtherCountries: CALL_CUSTOMER_CARE.From_OTHER_COUTRIES(),
    }),
    []
  );

  const handleCall = useCallback((number: string) => {
    try {
      const phoneUrl = `tel:${number.replace(/\s/g, '')}`;
      Linking.openURL(phoneUrl);
    } catch (error) {
      console.error('Error making call:', error);
    }
  }, []);

  const handleCallFromSaudi = useCallback(() => {
    handleCall(phoneNumbers.fromSaudi);
    setIsFraudModalVisible(false);
  }, [handleCall, phoneNumbers.fromSaudi]);

  const handleCallFromOther = useCallback(() => {
    handleCall(phoneNumbers.fromOtherCountries);
    setIsFraudModalVisible(false);
  }, [handleCall, phoneNumbers.fromOtherCountries]);

  const handleReportFraudPress = useCallback(() => {
    setIsFraudModalVisible(true);
  }, []);

  const handleCloseFraudModal = useCallback(() => {
    setIsFraudModalVisible(false);
  }, []);

  // Create filter tabs from categories (same as old implementation)
  const tabs = useMemo(() => getFAQsFilterTags(categories), [categories]);

  // Filter FAQs based on selected tab
  const filterFAQs = (tabIndex: number) => {
    if (!FAQs || FAQs.length === 0) {
      setFilteredFAQs([]);
      return;
    }
    if (tabIndex === 0) {
      // "All" tab - show all FAQs
      setFilteredFAQs(FAQs);
    } else {
      const selectedCategoryId = tabs[tabIndex]?.id;
      setFilteredFAQs(
        FAQs.filter((f: any) => f.category === selectedCategoryId)
      );
    }
  };

  // Re-filter when FAQs or activeTab changes
  useEffect(() => {
    filterFAQs(activeTab);
  }, [FAQs, activeTab]);

  const handleTabChange = (tabIndex: number) => {
    setActiveTab(tabIndex);
  };

  const handleComplaintPress = () => {
    navigation.navigate(PrivateRoutes.HELP_CENTER, {
      screen: HELP_CENTER_ROUTES.CATEGORY_SELECTION,
    });
  };

  const handleHistoryPress = () => {
    navigation.navigate(PrivateRoutes.HELP_CENTER, {
      screen: HELP_CENTER_ROUTES.TICKETS_HISTORY,
    });
  };

  const handleViewAllFAQs = useCallback(() => {
    navigation.navigate(PrivateRoutes.HELP_CENTER, {
      screen: HELP_CENTER_ROUTES.FAQs,
    });
  }, [navigation]);

  const handleSuggestionPress = () => {
    navigation.navigate(PrivateRoutes.HELP_CENTER, {
      screen: HELP_CENTER_ROUTES.suggestions,
    });
  };

  const items: ICellViewProps[] = [
    // {
    //   id: '1',
    //   title: {key: 'neopHelp&Support.Center.Option1'},
    //   subtitle: {key: 'neopHelp&Support.Center.Description2'},
    //   avatar: {
    //     iconName: 'esimV2_lampLight',
    //   },
    //   onPress: handleSuggestionPress,
    // },
    {
      id: '2',
      title: {key: 'neopHelp&Support.Center.Option3'},
      subtitle: {key: 'neopHelp&Support.Center.Description4'},
      avatar: {
        iconName: 'sad#revamp',
      },
      onPress: handleComplaintPress,
    },
  ];

  // Convert tabs to chips format for ChipsFilterGroup
  const categoryChips = useMemo(() => {
    // Filter out tabs that don't have a valid text (i.e., category was not found)
    return tabs
      .filter(
        (tab: any) =>
          tab.text !== undefined && tab.text !== null && tab.text !== ''
      )
      .map((tab: any) => ({
        label: tab.text,
        value: tab.id || '',
      }));
  }, [tabs]);

  return {
    items,
    categories,
    FAQs,
    categoryChips,
    filteredFAQs: filteredFAQs.slice(0, 5), // limit to 5 FAQs
    loading: categoriesLoading || faqsLoading,
    handleTabChange,
    activeTab,
    // Fraud modal
    isFraudModalVisible,
    handleReportFraudPress,
    handleCloseFraudModal,
    handleCallFromSaudi,
    handleCallFromOther,
    handleHistoryPress,
    handleViewAllFAQs,
  };
};

export default useController;
