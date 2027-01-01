// @flow

import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/core';
import moment from 'moment';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {SafeAreaView} from 'react-native-safe-area-context';
import { ActivityIndicator } from 'src/components/ActivityIndicator';
import { AppHeader } from 'src/components/AppHeaderV2';
import { Avatar } from 'src/components/Avatar';
import { SwitcherTabs } from 'src/components/TabsV2/switcherTabs';
import Tags from 'src/components/TagsV2';
import Text from 'src/components/TextV2/TextV2';
import { EmptyView } from 'src/components/emptyView';
import i18n from 'src/i18next/i18n';
import API from 'urpay/api';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import { useDispatch } from 'react-redux';
import useStatusBar from 'src/v2/features/marketplace/hooks/useStatusBar';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

const SENDER_TAB = 1;

const DMPEGiftHistory = () => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t } = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoader] = useState(true);
  const route = useRoute();
  const [selectedTab, setSelectedTab] = useState(
    route?.params?.showSenderTab ? SENDER_TAB : 0
  );
  const tabs = React.useMemo(() => {
    return [t('Received.Tab'), t('Sent.Tab')];
  }, []);
  const [gifts, setGifts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const dispatch = useDispatch();

  const pageSize = 10;

  useStatusBar(AppStylesV2.background_default, 'dark-content');

  useFocusEffect(
    React.useCallback(() => {
      refreshGiftList();
      dispatch(SetIsTabsShowing(false));
    }, [selectedTab])
  );

  React.useEffect(() => {
    refreshGiftList();
  }, [selectedTab]);

  const refreshGiftList = () => {
    setGifts([]);
    setCurrentPage(1);
    getGiftsHistory(selectedTab === SENDER_TAB);
  };

  const getGiftsHistory = async (isSender) => {
    setLoader(true);
    try {
      const response = await API.API_Calls.Store.getDMPGiftsHistory({
        isSender: isSender,
        pageSize,
        currentPage: 1,
      });
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setTotalCount(response?.body?.total_count);
        setGifts(response?.body?.items);
      }
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    } finally {
      setLoader(false);
    }
  };

  const loadMore = async () => {
    if (loadingMore || gifts.length >= totalCount || gifts.length === 0) {
      return;
    }

    try {
      setLoadingMore(true);
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);

      const response = await API.API_Calls.Store.getDMPGiftsHistory({
        isSender: selectedTab === SENDER_TAB,
        pageSize,
        currentPage: nextPage,
      });
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setGifts((prevState) => [...prevState, ...response?.body?.items]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingMore(false);
    }
  };

  const EmptySearchList = () => {
    return (
      <View style={styles.emptyContainer}>
        <EmptyView
          title={
            selectedTab === SENDER_TAB
              ? t('Gifts.EmptyState.Title2')
              : t('Gifts.EmptyState.Title1')
          }
          description={
            selectedTab === SENDER_TAB
              ? t('Gifts.EmptyState.Decription2')
              : t('Gifts.EmptyState.Decription1')
          }
          icon={{
            name: 'dmpSplit-egift-empty',
            withBackground: true,
            iconSize: 56,
          }}
          containerStyle={styles.emptyViewContainer}
        />
      </View>
    );
  };

  const itemRender = ({ item }) => {
    const fullName =
      selectedTab === SENDER_TAB ? item.receiver_name : item.sender_name;
    const occasion = item.occasion_description;
    const isOpen = item.is_opened;
    const giftDate =
      i18n.language === 'ar'
        ? moment(item?.created_at, 'YYYY-MM-DD').format('YYYY.MM.DD')
        : moment(item?.created_at, 'YYYY-MM-DD').format('DD.MM.YYYY');

    return (
      <TouchableOpacity
        onPress={() => {
          navigation.navigate(
            selectedTab === SENDER_TAB
              ? MarketPlaceRoutesList.DIGITAL.GIFT_DETAILS
              : MarketPlaceRoutesList.DIGITAL.NEW_GIFT,
            {
              giftOrderId: item.order_id,
              isSender: selectedTab === SENDER_TAB,
            }
          );
        }}
        style={styles.cardButton}
      >
        <View style={styles.cardContainer}>
          <View style={styles.cardContent}>
            <Avatar
              type="icon"
              size={42}
              name="dmpSplit-egift-avatar"
              bgColor={AppStylesV2.background_default}
            />
            <View style={styles.cardInfo}>
              <Text
                numberOfLines={1}
                color={AppStylesV2.content_heading}
                size={16}
                weight={510}
              >
                {fullName}
              </Text>
              <Text
                color={AppStylesV2.content_paragraph}
                size={12}
                weight={510}
                style={styles.occasionText}
              >
                {occasion}
              </Text>
              <Text color={AppStylesV2.content_heading} size={12} weight={510}>
                {giftDate}
              </Text>
            </View>
            <View>
              <Tags
                bgColor={
                  isOpen ? AppStylesV2.new_color_27 : AppStylesV2.new_color_30
                }
                textColor={
                  isOpen
                    ? AppStylesV2.content_positive
                    : AppStylesV2.new_text_color_1
                }
                icon={
                  isOpen ? 'dmpSplit-egift-opened' : 'dmpSplit-egift-not_opened'
                }
                text={isOpen ? t('Opened.Status') : t('NotOpened.Status')}
                style={styles.tagStyle}
              />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const LoadingMore = () => {
    return (
      <View style={styles.loadingMoreContainer}>
        {loading && <ActivityIndicator />}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* <StatusBar

 backgroundColor="transparent" barStyle="dark-content" /> */}
      <View style={styles.mainContainer}>
        <AppHeader
          headerText={t('EVoucher.MyGifts.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => {
              route?.params?.backToLanding
                ? navigation.navigate('MarketPlaceMainPage')
                : navigation.goBack();
            },
          }}
          bgColor={'transparent'}
        />
        <View style={styles.contentContainer}>
          <SwitcherTabs
            activeTab={selectedTab}
            items={tabs}
            onPress={setSelectedTab}
            style={styles.tabs}
          />
          {loading ? (
            <View style={styles.topPadding}>
              <ActivityIndicator />
            </View>
          ) : (
            <FlatList
              data={gifts}
              renderItem={itemRender}
              ListFooterComponent={LoadingMore}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => `${index}`}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
              ListEmptyComponent={EmptySearchList}
              contentContainerStyle={[styles.giftsList, styles.topPadding]}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DMPEGiftHistory;

const style = (AppStylesV2) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    mainContainer: {
      flex: 1,
      marginBottom: AppStylesV2.tabs_height,
    },
    contentContainer: {
      flex: 1,
    },
    tabs: {
      marginHorizontal: AppStylesV2.page_padding,
      marginTop: 24,
      paddingBottom: 4,
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '96.5%',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    emptyViewContainer: {
      width: '80%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginTop: '25%',
    },
    cardButton: {
      paddingBottom: AppStylesV2.page_padding,
    },
    cardContainer: {
      paddingVertical: 14,
      paddingHorizontal: 14,
      paddingStart: 16,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
    },
    cardContent: {
      flexDirection: 'row',
    },
    cardInfo: {
      flexDirection: 'column',
      marginLeft: 8,
      flex: 1,
    },
    occasionText: {
      marginVertical: 4,
    },
    tagStyle: {
      padding: 6,
    },
    loadingMoreContainer: {
      paddingBottom: 100,
    },
    giftsList: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    topPadding: {
      paddingTop: 12,
    },
  });
