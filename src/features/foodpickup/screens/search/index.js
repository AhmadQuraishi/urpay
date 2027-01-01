// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useRef} from 'react';
import {FlatList, TouchableOpacity, View} from 'react-native';

import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {useDispatch} from 'react-redux';
import Icon from 'src/components/IconsV2';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import {useNavigation, useRoute} from '@react-navigation/core';
import API from 'src/api';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';
import TextV2 from 'src/components/TextV2';
import {StoreItem} from './storeItem';
import {SearchInputV2} from 'src/components/SearchInputV2';
import {ModalRoutes} from 'src/routes/RoutesList';
import _ from 'lodash';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {useFocusEffect} from '@react-navigation/native';
import {Tabs} from 'src/components/TabsV2/tabs';
import {ProductCard} from 'src/components/foodPickupComponents/productCard';
import {I18nManager} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

const SEARCH_TAB = {
  STORES: 0,
  ITEMS: 1,
};

export const NGOFoodPickupSearch = (props): React.Node => {
  const [dataSource, setDataSource] = React.useState([]);
  const [searchHistory, setSearchHistory] = React.useState([]);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [loading, setLoader] = React.useState(false);
  const modalRef = React.useRef();
  const savedSearch = [];
  const timeoutVar = React.useRef();
  const menuListRef = React.useRef();
  const currentSearchCall = React.useRef(0);
  const params = useRef(useRoute()?.params);
  const navigation = useNavigation();
  const [submitting, setSubmitting] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(null);
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const searchRef = useRef();
  I18nManager.forceRTL(i18n.language === 'ar');

  const [isLoadingSearch, setIsLoadingSearch] = React.useState(false);
  const [searchedWord, setSearchedWord] = React.useState('');
  const [isFetchingMore, setIsFetchingMore] = React.useState(false);
  const {itemsQty, generateItemsQty} = useFoodPickupCart();
  const [searchTab, setSearchTab] = React.useState(SEARCH_TAB.STORES);
  const [withClear, setWithClear] = React.useState(false);

  const pagination = React.useRef<{
    currentPage: number,
    pageSize: number,
    canLoadMore: boolean,
  }>({
    currentPage: 1,
    pageSize: 10,
    totalPages: 0,
    canLoadMore: false,
  });

  React.useEffect(() => {}, []);

  useFocusEffect(
    React.useCallback(() => {
      generateItemsQty().then();
    }, [])
  );

  let totalQty = Object.values(itemsQty);
  totalQty = _.sum(totalQty);

  const onBack = () => {
    props.close();
  };

  const top = (step) => {
    searchRef.current?.scrollTop();
  };

  const closeModel = (step) => {
    navigation.goBack();
  };
  const getSearched = async () => {
    const savedSearch = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.SEARCHED_VALUE
    );
    setSearchHistory(JSON.parse(savedSearch));
  };

  const open = () => {
    getSearched();

    savedSearch.push(searchHistory);
    AsyncStorage.setItem(
      Util.Constants.ASYNC_STORAGE_KEYS.SEARCHED_VALUE,
      JSON.stringify(savedSearch)
    );
    modalRef.current.open('top');
  };

  const close = () => {
    modalRef.current.close();
  };

  const openMenu = () => {
    menuListRef.current.open();
  };
  const renderItem = ({item, index}) => {
    if (searchTab === SEARCH_TAB.STORES) {
      const d = parseFloat(item?.distance || 0).toFixed(1);
      return (
        <StoreItem
          {...getTestId('StoreItem.e75f334e-6166-42e4-90f6-00f14b39ade6')}
          storeItem={item}
          distance={d}
          index={index}
        />
      );
    } else {
      const restaurantName =
        i18n.language === 'ar' ? item?.vendor?.name_ar : item?.vendor?.name;
      const branchName =
        i18n.language === 'ar'
          ? item?.vendor?.branches?.[0]?.name_ar
          : item?.vendor?.branches?.[0]?.name;
      return (
        <TouchableOpacity
          key={`TouchableOpacity.${index}`}
          {...getTestId(
            'TouchableOpacity.9e5fdd80-b1c2-4160-a896-a7cc2f78f2d9.' + index
          )}
          onPress={() => {
            navigation.navigate(ModalRoutes.NGO.ITEM_DETAILS, {
              menu_id: item?.id,
              shopData: item?.vendor?.branches?.[0],
              showBrowseMenuButton: true,
            });
          }}>
          <ProductCard
            {...getTestId(
              'ProductCard.1dfc7d14-863f-45ed-af05-851dfaa2ad4b' + index
            )}
            index={index}
            key={`ProductCard.${index}`}
            type={11}
            title={i18n.language === 'ar' ? item?.name_ar : item?.name}
            subTitle={`${restaurantName} . ${branchName}`}
            subTitleNumOfLines={1}
            img={item.img}
            style={{marginBottom: 8}}
            amount={{amount: item.price}}
            tags={[
              {
                bgColor: AppStylesV2.background_default,
                icon: 'LocationFilled',
                iconColor: AppStylesV2.primary,
                style: {},
                text:
                  parseFloat(
                    item?.vendor?.branches?.[0]?.distance || 0
                  ).toFixed(1) +
                  ' ' +
                  t('foodPickup.km'),
                textColor: AppStylesV2.content_heading,
                type: 'white',
              },
              {
                bgColor: AppStylesV2.background_default,
                icon: 'RestaurantPreparationTime',
                iconColor: AppStylesV2.primary,
                style: {},
                text: item?.vendor?.prep_time + ' ' + t('foodPickup.mins'),

                textColor: AppStylesV2.content_heading,
                type: 'white',
              },
              {
                bgColor: AppStylesV2.background_default,
                icon: 'RestaurantTime',
                iconColor: AppStylesV2.primary,
                style: {},
                text: item?.vendor?.branches?.[0]?.isopen
                  ? t(`foodPickup.open`)
                  : t(`foodPickup.closed`),
                textColor: AppStylesV2.content_heading,
                type: 'white',
              },
            ]}
          />
        </TouchableOpacity>
      );
    }
  };

  const searchCall = async (searchWord: string, searchForMenu = searchTab) => {
    if (timeoutVar.current !== null) {
      clearTimeout(timeoutVar.current);
    }

    setSearchedWord(searchWord);
    setDataSource([]);
    setHasSearched(false);

    pagination.current = {
      ...pagination.current,
      currentPage: 1,
      canLoadMore: true,
    };
    currentSearchCall.current = currentSearchCall.current + 1;
    const oldSearchCall = currentSearchCall.current;

    timeoutVar.current = setTimeout(async () => {
      if (searchWord.trim().length < 2) {
        return;
      }
      try {
        setLoader(true);
        setIsLoadingSearch(true);

        let paramObj = {};
        if (params.current?.CategoryId) {
          paramObj = {
            category: params.current?.CategoryId,
          };
        }
        let result = await API.API_Calls.NGO.getSearchBranchesListNGO({
          paginated: 1,
          branch_page: pagination.current.currentPage,
          menu_page: pagination.current.currentPage,
          limit: pagination.current.pageSize,
          distance: 20,
          type: searchForMenu ? 'menu' : 'branch',
          query: searchWord?.trim(),
          lat: API.NGOHeaderData.Lat.toString(),
          lng: API.NGOHeaderData.Lng.toString(),
        });
        if (result.withError === true) {
          dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
          pagination.current = {
            ...pagination.current,
            canLoadMore: false,
          };
        } else {
          if (oldSearchCall === currentSearchCall.current) {
            setDataSource(searchForMenu ? result.menus : result.body);
            searchWord === '' ? setHasSearched(false) : setHasSearched(true);
            setSearchHistory(searchWord);
          }
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        if (oldSearchCall === currentSearchCall.current) {
          setLoader(false);
          setIsLoadingSearch(false);
        }
      }
    }, 500);
  };

  const handleLoadMore = async (): Promise<void> => {
    if (
      pagination.current.canLoadMore === false ||
      isLoadingSearch === true ||
      isFetchingMore === true ||
      dataSource?.length === 0
    ) {
      return;
    }

    try {
      setIsLoadingSearch(true);
      setIsFetchingMore(true);

      pagination.current = {
        ...pagination.current,
        currentPage: pagination.current.currentPage + 1,
      };

      let result = await API.API_Calls.NGO.getSearchBranchesListNGO({
        paginated: 1,
        branch_page: pagination.current.currentPage,
        menu_page: pagination.current.currentPage,
        limit: pagination.current.pageSize,
        distance: 20,
        type: searchTab === SEARCH_TAB.ITEMS ? 'menu' : 'branch',
        query: searchedWord?.trim(),
        lat: API.NGOHeaderData.Lat.toString(),
        lng: API.NGOHeaderData.Lng.toString(),
      });
      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else if (!result.body?.length && !result.menus?.length) {
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else {
        setDataSource((prev) => {
          return [
            ...prev,
            ...(searchTab === SEARCH_TAB.ITEMS ? result.menus : result.body),
          ];
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoadingSearch(false);
      setIsFetchingMore(false);
    }
  };

  const listFooter = React.useCallback(() => {
    return (
      <View
        {...getTestId('View.943cee7f-5c03-4a8d-a2bd-dc4783a48a1f')}
        style={{
          paddingTop: dataSource?.length === 0 ? 40 : 0,
          paddingBottom: 40,
        }}>
        {isLoadingSearch && (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.4c8e0824-c79d-4e60-b29d-401359adac86'
            )}
          />
        )}
      </View>
    );
  }, [dataSource?.length, isLoadingSearch]);

  const navigateToCart = () => {
    navigation.navigate(ModalRoutes.NGO.CART_MANAGEMENT);
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.ae380619-b727-4705-81b3-dfb734167603')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={false}
      withBottomPadding={true}>
      <AppHeader
        headerText={t('digitalMarketplace.foodPickUp')}
        withHeaderIcon={true}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => {
            navigation.goBack();
          },
        }}
        rightIcon={[
          {
            icon: 'BagFilled',
            fill: 'transparent',
            iconBgColor: AppStylesV2.background_light,
            action: navigateToCart,
            qty: totalQty === 0 ? null : totalQty,
          },
        ]}
      />
      <View
        {...getTestId('View.0b4a1995-ae67-48a7-b0a3-e83e53f4e0cd')}
        style={{paddingBottom: 5, paddingHorizontal: 16}}>
        <View
          {...getTestId('View.8e40489e-fb10-466b-b074-f7182bd0b81d')}
          style={{marginTop: 20}}>
          <SearchInputV2
            {...getTestId('SearchInputV2.d0bf4445-39ce-4711-988d-38ddc1e2a50b')}
            onChange={searchCall}
            placeholder={t('FoodPickup.Search.Placeholder')}
            withBorder={false}
            onClear={() => setWithClear(true)}
            clearColor={AppStylesV2.border_default}
          />

          <Tabs
            {...getTestId('Tabs.fd8b3c33-c1dd-434c-b138-36d48cfb29a9')}
            activeTab={searchTab}
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-start',
            }}
            items={[{text: t('Stores.Tab')}, {text: t('Items.Tab')}]}
            onPress={(tab) => {
              setSearchTab(tab);
              searchCall(searchedWord, tab);
            }}></Tabs>
        </View>
        <TextV2
          {...getTestId('TextV2.744cfe1e-23e9-4f5a-8df3-d202aac1d0f9')}
          color={AppStylesV2.content_paragraph}
          size="14"
          weight="510"
          style={{marginTop: 8}}>
          {dataSource?.length
            ? `${t('FoodPickup.Search.Hint', {
                ResultNumber: dataSource?.length,
              })}`
            : ''}
        </TextV2>
      </View>
      <View
        {...getTestId('View.481f8705-064b-459f-a1ff-00dc6a2f63c8')}
        style={{
          backgroundColor: AppStylesV2.background_default,
          padding: AppStylesV2.page_padding,
          marginBottom: 140,
        }}>
        <FlatList
          {...getTestId('FlatList.4f9ca678-02fd-4d98-b486-d10e74f6d8d4')}
          data={dataSource}
          windowSize={5}
          maxToRenderPerBatch={20}
          renderItem={renderItem}
          ListEmptyComponent={
            hasSearched ? (
              <View
                {...getTestId('View.2cb4d372-b95a-41d4-9f31-774777b05aaf')}
                style={{
                  backgroundColor: AppStylesV2.background_default,
                  alignItems: 'center',
                  padding: 8,
                }}>
                <Icon
                  {...getTestId('Icon.1f65245b-8466-496c-86a0-7801f8a828d5')}
                  name={'NotFound'}
                  fill={'transparent'}
                  width={120}
                  height={120}
                  style={{marginTop: 8, marginBottom: 24}}
                />
                <TextV2
                  {...getTestId('TextV2.cbd2f028-7b63-4c49-b8ea-7c4cd72b65ca')}
                  color={AppStylesV2.content_paragraph}
                  size={24}
                  style={{paddingBottom: 10}}>
                  {t('foodPickup.noResults')}{' '}
                </TextV2>
                <TextV2
                  {...getTestId('TextV2.e0d2ca82-8efa-4218-9fce-f573be2f94e8')}
                  color={AppStylesV2.content_paragraph}
                  size={14}>
                  {t('foodPickup.check')}{' '}
                </TextV2>
              </View>
            ) : null
          }
          keyExtractor={(item, index) => `${index}:Restaurant`}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.1}
          ListFooterComponent={listFooter}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </PageContainer>
  );
};
