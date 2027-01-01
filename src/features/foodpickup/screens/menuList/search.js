// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useRef} from 'react';
import {FlatList, Platform, TouchableOpacity, View} from 'react-native';

import {useNavigation, useRoute} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {AppStylesV2} from 'src/AppV2.style';
import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import Icon from 'src/components/IconsV2';
import PageContainer from 'src/components/PageContainer';
import {SearchInputV2} from 'src/components/SearchInputV2';
import TextV2 from 'src/components/TextV2';
import {ProductCard} from 'src/components/foodPickupComponents/productCard';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {SetToast} from 'urpay/redux/redux.actions';
import {ModalRoutes} from 'src/routes/RoutesList';

export const NGOFoodPickupMenuItemSearch = (props): React.Node => {
  const [dataSource, setDataSource] = React.useState([]);
  const [searchHistory, setSearchHistory] = React.useState([]);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [loading, setLoader] = React.useState(false);
  const timeoutVar = React.useRef();
  const params = useRef(useRoute()?.params);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const {generateItemsQty, cart, readAndValidateCart} = useFoodPickupCart();

  const [isLoadingSearch, setIsLoadingSearch] = React.useState(false);
  const [searchedWord, setSearchedWord] = React.useState('');
  const [isFetchingMore, setIsFetchingMore] = React.useState(false);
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

  useFocusEffect(
    React.useCallback(() => {
      generateItemsQty().then();
      readAndValidateCart().then();
    }, [])
  );
  React.useEffect(() => {
    searchCall('');
  }, []);
  const goBack = () => {
    navigation.goBack();
  };

  const openMenu = (menu_id) => {
    navigation.navigate(ModalRoutes.NGO.ITEM_DETAILS, {
      menu_id,
      shopData: params.current?.shopData,
    });
  };

  const renderItem = ({item, index}) => {
    const itemCartQuantity = cart?.items?.reduce((prev, current) => {
      return (prev += current.menu_id === item.id ? current.qty : 0);
    }, 0);
    return (
      <TouchableOpacity
        {...getTestId('TouchableOpacity.2be60cec-94dc-48a4-8485-160ef80ab52e')}
        onPress={openMenu.bind(this, item.id)}
        activeOpacity={1}
        style={{marginBottom: 8}}>
        <ProductCard
          {...getTestId(
            'ProductCard.c6dc8ca2-1087-4c27-89fd-44f800c1c6cf' + index
          )}
          index={index}
          key={`ProductCard.${index}`}
          type={itemCartQuantity ? 2 : 10}
          title={i18n.language === 'ar' ? item?.name_ar : item?.name}
          subTitle={
            item.calories !== null
              ? i18n.language === 'ar'
                ? item.calories + ' ' + t('foodPickup.cal')
                : t('foodPickup.cal') + ' ' + item.calories
              : ''
          }
          amount={{amount: item.price}}
          img={item.img}
          quantity={itemCartQuantity}
        />
      </TouchableOpacity>
    );
  };

  const searchCall = async (searchWord: string) => {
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

    timeoutVar.current = setTimeout(async () => {
      if (searchWord.trim().length == 1) {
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

        let result = await API.API_Calls.NGO.fetchMenuItems({
          category_id: null,
          limit: pagination.current.pageSize,
          paginated: 1,
          query: searchWord,
          page: pagination.current.currentPage,
          vendor_id: props.route?.params?.vendor_id,
          branch_id: props.route?.params?.branch_id,
        });
        if (result.withError === true) {
          dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
          pagination.current = {
            ...pagination.current,
            canLoadMore: false,
          };
        } else {
          setDataSource(result.body);
          searchWord === '' ? setHasSearched(false) : setHasSearched(true);
          setSearchHistory(searchWord);
        }
      } catch (e) {
        console.error('error search api:', e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoader(false);
        setIsLoadingSearch(false);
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

      let result = await API.API_Calls.NGO.fetchMenuItems({
        category_id: null,
        limit: pagination.current.pageSize,
        paginated: 1,
        query: searchedWord,
        page: pagination.current.currentPage,
        vendor_id: props.route?.params?.vendor_id,
        branch_id: props.route?.params?.branch_id,
      });

      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else if (!result.body?.length) {
        pagination.current = {
          ...pagination.current,
          canLoadMore: false,
        };
      } else {
        setDataSource((prev) => {
          return [...prev, ...result.body];
        });
      }
    } catch (e) {
      console.error('error load more search api:', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoadingSearch(false);
      setIsFetchingMore(false);
    }
  };

  const listFooter = React.useCallback(() => {
    return (
      <View
        {...getTestId('View.b31daef3-1a58-4006-b0b6-4c361263cbb8')}
        style={{
          paddingTop: dataSource?.length === 0 ? 40 : 0,
          paddingBottom: 40,
        }}>
        {isLoadingSearch && (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.4cca5840-22cd-4186-94d3-a95bd7f0cf41'
            )}
          />
        )}
      </View>
    );
  }, [dataSource?.length, isLoadingSearch]);

  return (
    <PageContainer
      {...getTestId('PageContainer.a36177d3-abab-4882-9ee5-f4d7b27396e8')}
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={false}
      withBottomPadding={true}>
      <AppHeader
        headerText={t('FoodPickup.MenuSearch', 'Menu Search')}
        withHeaderIcon={true}
        rightIcon={[
          {
            icon: 'Cancel',
            action: goBack,
          },
        ]}
      />
      <View
        {...getTestId('View.e44ceb5a-e702-4d5d-bb94-785165fa244c')}
        style={{paddingBottom: 5}}>
        <View
          {...getTestId('View.655f96d9-f956-457b-b217-f3240407ccc1')}
          style={{marginTop: 20}}>
          <SearchInputV2
            {...getTestId('SearchInputV2.ce1cc31e-97fb-4fc7-b77d-6ef5bc6a5a55')}
            onChange={searchCall}
            placeholder={t('FoodPickup.ItemSearch.Placeholder')}
            withBorder={false}
            clearColor={AppStylesV2.border_default}
            style={{
              marginHorizontal: AppStylesV2.page_padding,
            }}
            onClear={() => setWithClear(true)}
          />
        </View>
        {searchedWord.trim().length > 0 ? (
          <TextV2
            {...getTestId('TextV2.0046aec3-2f98-4569-8097-f13aed9cff3b')}
            color={AppStylesV2.content_paragraph}
            size="14"
            weight="510"
            style={{marginTop: 8, marginHorizontal: 16}}>
            {dataSource?.length
              ? `${t('FoodPickup.Search.Hint', {
                  ResultNumber: dataSource?.length,
                })}`
              : ''}
          </TextV2>
        ) : null}
      </View>
      <View
        {...getTestId('View.f5796c2c-9609-40ae-80db-a79af7873205')}
        style={{
          backgroundColor: AppStylesV2.background_default,
          padding: AppStylesV2.page_padding,
          marginBottom: Platform.OS === 'ios' ? 130 : 70,
        }}>
        <FlatList
          {...getTestId('FlatList.0de51852-3247-40c4-a031-bb34e47f7a24')}
          data={dataSource}
          renderItem={renderItem}
          ListEmptyComponent={
            hasSearched ? (
              <View
                {...getTestId('View.59cc630e-3b6c-4652-bbef-23d5bdf21c90')}
                style={{
                  backgroundColor: AppStylesV2.background_default,
                  alignItems: 'center',
                  padding: 8,
                }}>
                <Icon
                  {...getTestId('Icon.2a13ab6f-f540-47ab-afe3-ecb23af07cbe')}
                  name={'NotFound'}
                  fill={'transparent'}
                  width={120}
                  height={120}
                  style={{marginTop: 8, marginBottom: 24}}
                />
                <TextV2
                  {...getTestId('TextV2.795876ce-1307-456f-9154-2ca0da5f780a')}
                  color={AppStylesV2.content_paragraph}
                  size={24}
                  style={{paddingBottom: 10}}>
                  {t('foodPickup.noResults')}{' '}
                </TextV2>
                <TextV2
                  {...getTestId('TextV2.1cf393fe-1dbe-4f2b-ae51-d086fd9fab34')}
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
