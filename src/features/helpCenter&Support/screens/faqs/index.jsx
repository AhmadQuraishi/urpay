import {View} from 'react-native';
import React, {useState, useEffect} from 'react';
import PageContainer from 'src/components/PageContainer';
import {styles} from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {AppHeader} from 'src/components/AppHeaderV2';
import {PageSpace} from 'urpay/components';
import Text from 'src/components/TextV2/TextV2';
import {useTranslation} from 'react-i18next';
import {FAQItem} from '../../components';
import Button from 'src/components/ButtonV2';
import {Tabs} from 'src/components/TabsV2/tabs';
import {useNavigation} from '@react-navigation/core';
import {useCategories, useFAQs} from '../../hooks';
import {HELP_CENTER_ROUTES} from '../../constants';
import {Loader} from 'src/components/Loader';
import {getFAQsFilterTags} from '../../utils';

export const FAQs = () => {
  const _styles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {FAQs, loading} = useFAQs();
  const {categories} = useCategories();

  // State for active tab and filtered FAQs
  const [activeTab, setActiveTab] = useState(0);
  const [filteredFAQs, setFilteredFAQs] = useState([]);

  // Define tabs with category IDs using provided keys for first three, and new keys for the rest
  const tabs = getFAQsFilterTags(categories);
  // Filter FAQs based on selected tab
  const filterFAQs = (tabIndex) => {
    if (tabIndex === 0) {
      // Show all FAQs
      setFilteredFAQs(FAQs);
    } else {
      // Filter by category ID
      const selectedCategoryId = tabs[tabIndex].id;
      const filtered = FAQs.filter(
        (faq) => faq.category === selectedCategoryId
      );
      setFilteredFAQs(filtered);
    }
  };

  // Handle tab press
  const handleTabPress = (tabIndex) => {
    setActiveTab(tabIndex);
    filterFAQs(tabIndex);
  };

  // Initialize filtered FAQs when FAQs data changes
  useEffect(() => {
    if (FAQs && FAQs.length > 0) {
      filterFAQs(activeTab);
    }
  }, [FAQs, activeTab]);

  console.log('FAQs', FAQs);
  return (
    <PageContainer
      style={_styles.container}
      withPadding={false}
      withScroll
      withBottomPadding
      bgColor={AppStylesV2.background_default}
      scrollViewProps={{
        style: {backgroundColor: AppStylesV2.background_default},
      }}>
      <AppHeader
        headerText={t('Help.Center.Section')}
        leftIcon={{icon: 'ArrowLeft', action: navigation.goBack}}
        type="DEFAULT"
      />
      <Loader visible={loading} />
      <View style={_styles.content}>
        <PageSpace size={16} />
        <Tabs
          activeTab={activeTab}
          onPress={handleTabPress}
          items={tabs.map((tab) => ({text: tab.text}))}
        />
        <PageSpace size={8} />
        <View style={_styles.questionsContainer}>
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item, index) => (
              <FAQItem
                key={index + item.id}
                question={item.question}
                answer={item.answer}
                noDivider={index === filteredFAQs.length - 1}
              />
            ))
          ) : (
            <Text size="16" style={{textAlign: 'center', padding: 20}}>
              No FAQs found for this category.
            </Text>
          )}
        </View>
        <PageSpace size={24} />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}>
          <Text size="16">{t('Help&Sup.Center.Section2')}</Text>
          <Button
            type={'transparent'}
            label={t('ContactUs.Button')}
            action={() => {
              navigation.navigate(HELP_CENTER_ROUTES.contactUs);
            }}
          />
        </View>
      </View>
    </PageContainer>
  );
};
