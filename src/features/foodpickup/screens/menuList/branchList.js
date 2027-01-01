// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation, useRoute} from '@react-navigation/core';
import i18n from 'i18next';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {AppStylesV2} from 'src/AppV2.style';
import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import {EmptyView} from 'src/components/ListView/emptyView';
import PageContainer from 'src/components/PageContainer';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {SearchInputV2} from 'src/components/SearchInputV2';
import TextV2 from 'src/components/TextV2';
import {ProductCard} from 'src/components/foodPickupComponents/productCard';
import {SetToast} from 'urpay/redux/redux.actions';
import Icon from 'src/components/IconsV2';
export const BranchList = (props) => {
  const [loading, setLoader] = React.useState(false);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [branches, setBranches] = React.useState(null);
  const dispatch = useDispatch();
  const shopData = useRoute().params?.shopData;
  const branchesList = useRoute().params?.branches;
  const timeoutVar = React.useRef();
  const route = useRoute();
  React.useEffect(() => {
    setBranches(branchesList);
  }, []);

  const searchCall = async (searchWord: string) => {
    if (timeoutVar !== null) {
      clearTimeout(timeoutVar.current);
    }

    timeoutVar.current = setTimeout(async () => {
      try {
        let result = await API.API_Calls.NGO.getRestaurantList({
          // has_menus: 1,
          paginated: 1,
          // limit: pagination.current.pageSize,
          // page: pagination.current.currentPage,
          sort_by: 'distance',
          distance: 2000000,
          vendor_id: shopData.vendor.id.toString(),
          lat: API.NGOHeaderData.Lat.toString(),
          lng: API.NGOHeaderData.Lng.toString(),
          query: searchWord ? searchWord?.trim() : '',
        });

        if (result.withError === true) {
          dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        } else {
          setBranches(result.body);
        }

        setLoader(false);
      } catch (e) {
        setLoader(false);

        if (e?.header?.status) {
          dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
        } else {
          dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
        }
      }
    }, 500);
  };

  const onSelect = (id) => {
    route?.params?.changeBranch(id);
    navigation.goBack();
  };

  const renderItem = ({item, index}) => {
    return (
      <>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.ee0e93e0-e441-46e6-82bf-170095400564.' + index
          )}
          onPress={onSelect.bind(this, item.id)}
          style={styles.productButton}>
          <ProductCard
            {...getTestId(
              'ProductCard.92f392b5-411b-462b-8766-a599a873a543' + index
            )}
            index={index}
            key={`ProductCard.${index}`}
            style={styles.productCard}
            type={9}
            img={shopData.vendor?.avatar}
            tags={[
              {
                text: `${parseFloat(item.distance).toFixed(1)} ${t(
                  'foodPickup.km'
                )}`,
                icon: 'RestaurantPin',
                bgColor: AppStylesV2.background_default,
                textColor: AppStylesV2.content_heading,
              },
            ]}
            title={
              i18n.language === 'en'
                ? shopData.vendor?.name
                : shopData.vendor?.name_ar
            }
            subTitle={i18n.language === 'ar' ? item?.street_ar : item?.street}
            rate={item?.rate}
            status={item.isopen}
          />
        </TouchableOpacity>
      </>
    );
  };

  const closeModel = () => {
    navigation.goBack();
  };

  return (
    <>
      <View
        {...getTestId('View.ba87463c-046c-49e2-9025-661ae4f21897')}
        style={styles.mainContainer}>
        <PageContainer
          {...getTestId('PageContainer.090bf44a-8719-4645-b16b-57f2912d5eae')}
          bgColor={'#F9FAFC'}
          withPadding={false}
          withScroll={true}
          withBottomPadding={true}>
          {loading === true ? (
            <View
              {...getTestId('View.53361396-f1a5-44ef-b382-737eb140e36e')}
              style={styles.spinner}>
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.977115a7-f1b7-4ecb-93df-01d87abcaa3d'
                )}
                size={'small'}
              />
            </View>
          ) : (
            <>
              <AppHeader
                headerText={
                  i18n.language === 'en'
                    ? shopData.vendor?.name + ' ' + t('foodPickup.branches')
                    : t('foodPickup.branches') + ' ' + shopData.vendor?.name_ar
                }
                leftIcon={{
                  icon: 'ArrowLeft',
                  action: closeModel,
                }}
                rightIcon={[
                  {
                    icon: 'RestaurantViewDirections',
                    action: closeModel,
                    fill: AppStylesV2.background_light,
                    iconBgColor: AppStylesV2.background_light,
                  },
                ]}
              />

              <View
                {...getTestId('View.f1ee52a8-0d1e-408e-a5a3-a8950cb0b97c')}
                style={styles.search}>
                <SearchInputV2
                  {...getTestId(
                    'SearchInputV2.e952c262-bb8f-4138-822f-ddd4e37f077f'
                  )}
                  onChange={searchCall}
                  placeholder={t('foodPickup.search')}
                  withBorder={true}
                  style={styles.searchInput}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.d7f0edb5-0da6-4af9-bd73-9aac42c8de02'
                  )}
                />
              </View>
              <View {...getTestId('View.ec27b1f7-1192-4351-b296-6a3bded6452a')}>
                <FlatList
                  {...getTestId(
                    'FlatList.943eb100-f7e6-4237-9089-86432eef528a'
                  )}
                  data={branches}
                  renderItem={renderItem}
                  contentContainerStyle={{
                    paddingBottom: 100,
                  }}
                  onEndReachedThreshold={0.1}
                  ListEmptyComponent={
                    <View
                      {...getTestId(
                        'View.3227d106-f7c6-4c1d-ac52-8759f7ffd6d5'
                      )}
                      style={{
                        backgroundColor: AppStylesV2.background_default,
                        alignItems: 'center',
                        padding: 80,
                      }}>
                      <Icon
                        {...getTestId(
                          'Icon.cd7f801e-5a41-40bd-b4d9-404fe1e4c37a'
                        )}
                        name={'NotFound'}
                        width={120}
                        height={120}
                        style={{marginTop: 8, marginBottom: 24}}
                      />
                      <TextV2
                        {...getTestId(
                          'TextV2.a3cf86c8-f0a3-49fb-96db-2468d6faf21f'
                        )}
                        color={AppStylesV2.content_paragraph}
                        size={24}
                        style={{paddingBottom: 10}}>
                        {t('foodPickup.noResults')}{' '}
                      </TextV2>
                      <TextV2
                        {...getTestId(
                          'TextV2.e22fde76-5acb-4c49-ad42-dba4aec7e409'
                        )}
                        color={AppStylesV2.content_paragraph}
                        size={14}>
                        {t('foodPickup.check')}{' '}
                      </TextV2>
                    </View>
                  }
                  keyExtractor={(item, index) => `${item.id}:${index}`}
                  scrollEnabled={false}
                />
              </View>
            </>
          )}
        </PageContainer>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  productButton: {
    flexDirection: 'row',
    flex: 1,
    marginHorizontal: 15,
  },
  productCard: {
    width: '100%',
    marginBottom: 8,
  },
  mainContainer: {
    backgroundColor: '#F9FAFC',
    flex: 1,
  },
  spinner: {
    alignItems: 'center',
    flex: 1,
  },
  search: {
    marginTop: 20,
  },
  searchInput: {
    marginHorizontal: AppStylesV2.page_padding,
  },
});
