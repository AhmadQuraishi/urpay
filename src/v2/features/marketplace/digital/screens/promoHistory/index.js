// @flow

import { useNavigation } from '@react-navigation/core';
import moment from 'moment';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Platform, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator } from 'src/components/ActivityIndicator';
import { AppHeader } from 'src/components/AppHeaderV2';
import { SwitcherTabs } from 'src/components/TabsV2/switcherTabs';
import i18n from 'src/i18next/i18n';
import PromoCard from '../../components/PromoCard';
import Tags from 'src/components/TagsV2';
import API from 'urpay/api';
import { RootReducer } from 'src/../App';
import { SetToast } from 'urpay/redux/redux.actions';
import { EmptyView } from 'src/components/emptyView';
import { useTheme } from 'src/Theme/useTheme';

const DMPPromoHistory = () => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoader] = React.useState(true);
  const [selectedTab, setSelectedTab] = useState(0);
  const tabs = React.useMemo(() => {
    return [
      t('Digitals.Active.Tab', 'Active'),
      t('Digitals.Used.Tab'),
      t('Digitals.Expired.Tab'),
    ];
  }, []);
  const [promoCodes, setPromoCodes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [totalCount, setTotalCount] = React.useState(0);

  const promoStatuses = {
    0: 'active',
    1: 'used',
    2: 'expired',
  };
  const pageSize = 10;

  React.useEffect(() => {
    const statusBarSettings = {
      backgroundColor: AppStylesV2.background_default,
      barStyle: 'dark-content',
      animated: true,
    };

    // if (Platform.OS === 'android') {
    //   StatusBar.setBackgroundColor(statusBarSettings.backgroundColor);
    // }

    // StatusBar.setBarStyle(
    //   statusBarSettings.barStyle,
    //   statusBarSettings.animated,
    // );

    const stackEntry = StatusBar.pushStackEntry(statusBarSettings);

    return () => {
      StatusBar.popStackEntry(stackEntry);
    };
  }, []);

  React.useEffect(() => {
    setPromoCodes([]);
    setCurrentPage(1);
    getPromoCodesHistory(promoStatuses[selectedTab]);
  }, [selectedTab]);

  const getPromoCodesHistory = async (status) => {
    setLoader(true);
    try {
      const response = await API.API_Calls.Store.getDMPInquiry({
        status: status,
        pageSize,
        currentPage: 1,
      });
      if (response.withError === true) {
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      } else {
        setTotalCount(response?.body?.total_records);
        setPromoCodes(response?.body?.records);
      }
      setLoader(false);
    } catch (error) {
      setLoader(false);
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(error.errorCode), 'danger')
      );
    }
  };

  const loadMore = async () => {
    if (
      loadingMore ||
      promoCodes.length >= totalCount ||
      promoCodes.length == 0
    ) {
      return;
    }

    try {
      setLoadingMore(true);
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);

      const response = await API.API_Calls.Store.getDMPInquiry({
        status: promoStatuses[selectedTab],
        pageSize,
        currentPage: nextPage,
      });
      if (response.withError === true) {
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      } else {
        setPromoCodes((prevState) => [
          ...prevState,
          ...response?.body?.records,
        ]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingMore(false);
    }
  };

  const itemRender = ({ item, index }) => {
    const promoName = item.code;
    const shortDescription = item.label;
    const promoDate = item?.expiration_date
      ? i18n.language === 'ar'
        ? moment(item?.expiration_date, 'YYYY-MM-DD').format('YYYY.MM.DD')
        : moment(item?.expiration_date, 'YYYY-MM-DD').format('DD.MM.YYYY')
      : t('Digitals.Promos.Unlimited', 'unlimited');
    const isFreshPromo = item.current_number_of_use == 0;

    return (
      <PromoCard
        index={index}
        isSelected={false}
        onPressItem={() => {}}
        showWhiteBG
        promoName={promoName}
        promoDate={promoDate}
        shortDescription={shortDescription}
        containerStyle={{ marginLeft: 0, opacity: selectedTab == 0 ? 1 : 0.5 }}
        tag={
          selectedTab == 0 ? (
            <Tags
              text={
                isFreshPromo
                  ? t('Digitals.Active.Tab')
                  : t(
                      'Digitals.Promos.Hint5',
                      'Used {{value1}} out of {{value2}} times',
                      {
                        value1: item.current_number_of_use,
                        value2:
                          item.total_number_of_use ||
                          t('Digitals.Promos.Unlimited', 'unlimited'),
                      }
                    )
              }
              textColor={
                isFreshPromo
                  ? AppStylesV2.content_positive
                  : AppStylesV2.solid_color_10
              }
              bgColor={
                isFreshPromo
                  ? AppStylesV2.new_color_27
                  : AppStylesV2.new_color_28
              }
              textSize="10"
              icon={
                isFreshPromo
                  ? 'dmpSplit-store-center-promo-active-fresh'
                  : 'dmpSplit-store-center-promo-active'
              }
              style={{
                justifyContent: 'flex-start',
                width: 'fit-content',
                alignSelf: 'flex-start',
                marginTop: 6,
              }}
            />
          ) : selectedTab == 1 ? (
            <Tags
              text={t('Digitals.Promos.Hint4')}
              textColor={AppStylesV2.content_paragraph}
              bgColor={AppStylesV2.background_default}
              textSize="10"
              icon="dmpSplit-store-center-promo-used"
              style={{
                justifyContent: 'flex-start',
                width: 'fit-content',
                alignSelf: 'flex-start',
                marginTop: 6,
              }}
            />
          ) : (
            <></>
          )
        }
      />
    );
  };

  const EmptyList = () => {
    const titles = [
      t('Digitals.EmptyPromo.Title'),
      t('Digitals.EmptyPromo.Title'),
      t('Digitals.ExpiredPromo.Title'),
    ];
    const descriptions = [
      t('Digitals.EmptyPromo.Description'),
      t('Digitals.EmptyPromo.Description'),
      t('Digitals.ExpiredPromo.Description'),
    ];
    return (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '96.5%',
          paddingHorizontal: AppStylesV2.page_padding,
        }}
      >
        <EmptyView
          title={titles[selectedTab]}
          description={descriptions[selectedTab]}
          icon={{
            name: 'dmpSplit-promo-empty',
            withBackground: true,
            iconSize: 56,
          }}
          containerStyle={{
            width: '80%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            marginTop: '25%',
          }}
        />
      </View>
    );
  };

  const LoadingMore = React.useCallback(() => {
    return (
      <View style={{ paddingBottom: 100 }}>
        {loading && <ActivityIndicator />}
      </View>
    );
  }, [loading]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      {/* <StatusBar

 backgroundColor="transparent" barStyle="dark-content" /> */}
      <View
        style={{
          flex: 1,
          marginBottom: AppStylesV2.tabs_height,
        }}
      >
        <AppHeader
          headerText={t('Digitals.PromoPage.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => navigation.goBack(),
          }}
          bgColor={'transparent'}
        />
        <View style={{ marginHorizontal: 16, flex: 1 }}>
          <SwitcherTabs
            activeTab={selectedTab}
            items={tabs}
            onPress={setSelectedTab}
            style={{
              marginTop: 24,
              marginBottom: 16,
            }}
          />
          {loading ? (
            <ActivityIndicator />
          ) : (
            <FlatList
              data={promoCodes}
              renderItem={itemRender}
              ListFooterComponent={LoadingMore}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => `${index}`}
              isScrollEnabled={true}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
              ListEmptyComponent={EmptyList}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DMPPromoHistory;
