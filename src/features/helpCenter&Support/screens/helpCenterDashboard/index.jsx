import {View} from 'react-native';
import React, {useEffect, useState} from 'react';
import PageContainer from 'src/components/PageContainer';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {CurvedView} from 'src/components/summaryWrapper';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import {Tabs} from 'src/components/TabsV2/tabs';
import Button from 'src/components/ButtonV2';
import {CardWithIcon} from 'src/components/CardWithIcon';
import {width} from 'src/features/marketplace/digital/util';
import {FAQItem, ReportFraud} from '../../components';
import {useNavigation} from '@react-navigation/core';
import {HELP_CENTER_ROUTES, SERVICES_IDS} from '../../constants';
import {useController} from './useController';
import languageUtil from 'urpay/utils/languageUtil';
import {Loader} from 'src/components/Loader';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';
import {Util} from 'urpay/utils';
import {ScrollView} from 'react-native-gesture-handler';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {getFAQsFilterTags, getNextRoute} from '../../utils';

export const HelpCenterDashboardScreen = () => {
  const _styles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const ITEM_WIDTH = width / 2 - 24;
  const insets = useSafeAreaInsets();
  const {
    categories,
    loading,
    reportFraudRef,
    openReportFraud,
    handleSelectSaudi,
    handleSelectOtherCountry,
    goToCreateTicket,
    FAQs,
  } = useController();

  const tabs = getFAQsFilterTags(categories);
  const [activeTab, setActiveTab] = useState(0);
  const [filteredFAQs, setFilteredFAQs] = useState([]);
  const filterFAQs = (tabIndex) => {
    if (!FAQs || FAQs.length === 0) {
      setFilteredFAQs([]);
      return;
    }
    if (tabIndex === 0) {
      setFilteredFAQs(FAQs);
    } else {
      const selectedCategoryId = tabs[tabIndex].id;
      setFilteredFAQs(FAQs.filter((f) => f.category === selectedCategoryId));
    }
  };
  const handleTabPress = (tabIndex) => {
    setActiveTab(tabIndex);
  };
  useEffect(() => {
    filterFAQs(activeTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [FAQs, activeTab]);
  // show all categories (previously hid Data Management)
  const filteredCategories = categories || [];

  return (
    <>
      <PageContainer
        style={_styles.container}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        bgColor={AppStylesV2.background_default}
        scrollViewProps={{
          style: {backgroundColor: AppStylesV2.background_default},
        }}>
        <AppHeader
          headerText={t('Help&Sup.Center.Header')}
          rightIcon={[
            {
              icon: 'SupportTicket',
              action: () =>
                navigation.navigate(HELP_CENTER_ROUTES.supportTickets),
            },
          ]}
          leftIcon={{icon: 'ArrowLeft', action: navigation.goBack}}
          type="ACTION"
        />
        <CurvedView></CurvedView>

        <ScrollView>
          <Loader visible={loading} />
          <View style={_styles.content}>
            <PageSpace size={16} />
            <EntitlementWrapper
              pageKey={Util.Constants.ITEM_ENTITLEMENTS.HELP_AND_SUPPORT}
              action={'hide'}>
              <PageSpace size={12} />
              <Text size="20">{t('Help&Sup.Center.Title2')}</Text>
              <PageSpace size={4} />
              <Text size="14" color={AppStylesV2.content_paragraph}>
                {t('Help&Sup.Center.Description')}
              </Text>
              <PageSpace size={24} />
              <View style={_styles.categories}>
                {filteredCategories.map((item) => (
                  <CardWithIcon
                    asIconWithNoBG
                    key={item.id} // eslint-disable-line
                    icon={item.icon}
                    iconFill={AppStylesV2[item.color]}
                    label={languageUtil.translate(item.title)}
                    labelSize={14}
                    type={'white'}
                    style={{width: ITEM_WIDTH, minHeight: 80}}
                    onPress={() => goToCreateTicket({category: item})}
                  />
                ))}
              </View>
            </EntitlementWrapper>
            <PageSpace size={24} />
            <Button
              icon="signWarning"
              type="secondary"
              label={t('ReportFraud.Button')}
              action={openReportFraud}
            />
            <PageSpace size={24} />
            <Text size="20">{t('Help&Sup.Center.Title1')}</Text>
            <PageSpace size={8} />
            <Tabs
              activeTab={activeTab}
              onPress={handleTabPress}
              items={tabs.map((tab) => ({text: tab.text}))}
            />
            <PageSpace size={8} />
            <View style={_styles.questionsContainer}>
              {(filteredFAQs.length > 0 ? filteredFAQs : FAQs)
                .slice(0, 5)
                .map((item, index, arr) => (
                  <FAQItem
                    key={index + item.id}
                    question={item.question}
                    answer={item.answer}
                    noDivider={index === arr.length - 1}
                  />
                ))}
            </View>
            <Button
              type="transparent"
              label={t(' ViewAllFAQs.Button')}
              action={() => {
                navigation.navigate(HELP_CENTER_ROUTES.FAQs);
              }}
            />
            <PageSpace size={insets.bottom + AppStylesV2.page_padding} />
          </View>
        </ScrollView>
      </PageContainer>

      <ReportFraud
        ref={reportFraudRef}
        onSelectSaudi={handleSelectSaudi}
        onSelectOtherCountry={handleSelectOtherCountry}
      />
    </>
  );
};
