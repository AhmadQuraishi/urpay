// @flow

import getTestId from 'urpay/utils/getTestId';
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import _ from 'lodash';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {
  FlatList,
  Image,
  Linking,
  Platform,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {AppStylesV2} from 'src/AppV2.style';
import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import {Avatar} from 'src/components/Avatar';
import Button from 'src/components/ButtonV2';
import {PageDivider} from 'src/components/PageDivider';
import {Tabs} from 'src/components/TabsV2/tabs';
import Tags from 'src/components/TagsV2';
import Text from 'src/components/TextV2';
import {ProductCard} from 'src/components/foodPickupComponents/productCard';
import {PopUpCard} from 'src/components/popUpCard';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {ModalRoutes} from 'src/routes/RoutesList';
import {NGOCartMenu} from './cart';
import style from 'src/components/foodPickupComponents/resturantCard/style';
import IconV2 from 'src/components/IconsV2';
import TextV2 from 'src/components/TextV2';
import styles from './style';
import {LastOrder} from './lastOrder';
import FastImage from 'react-native-fast-image';

type Props = {
  id: string,
  vendor_id: string,
};

export const NGOMenuList = (props: Props) => {
  const navigation = useNavigation();
  const [shopData, setShopData] = React.useState([]);
  const [menuItem, setMenuItem] = React.useState([]);
  const {itemsQty, generateItemsQty, cart, readAndValidateCart} =
    useFoodPickupCart();
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const [isLoadingItems, setIsLoadingItems] = React.useState(false);
  const [categories, setCategories] = React.useState([]);
  const [loading, setLoader] = React.useState(false);
  const [menuLoading, setMenuLoading] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState();
  const [activeTabIndex, setActiveTabIndex] = React.useState(0);
  const branch_id = useRoute().params?.id;
  const pagination = React.useRef<{
    currentPage: number,
    pageSize: number,
    canLoadMore: boolean,
  }>({
    currentPage: 1,
    pageSize: 10,
    canLoadMore: false,
  });
  const branchClosedRef = React.useRef();

  let totalQty = Object.values(itemsQty);
  totalQty = _.sum(totalQty);

  React.useEffect(() => {
    getShopData(branch_id);
    getMenuListItem(branch_id).then();
    getCategories();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      generateItemsQty().then();
      readAndValidateCart().then();
    }, [])
  );

  const openBranches = () => {
    navigation.navigate(ModalRoutes.NGO.BRANCH_LIST_MAP, {
      shopData,
      updateBranch,
    });
  };

  const updateBranch = (id) => {
    getMenuListItem(id);
    getShopData(id);
  };

  const openGoogleMaps = (lat, long) => {
    const latitude = lat;
    const longitude = long;
    const url = Platform.select({
      ios: `comgooglemaps-x-callback://?daddr=${latitude},${longitude}&directionsmode=driving`,
      // android: `geo:0,0?q=${latitude}،${longitude}`,
      android: `http://maps.google.com/maps?daddr=${latitude},${longitude}`,
    });

    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        return Linking.openURL(url);
      } else {
        return Linking.openURL(url);
      }
    });
  };

  const getShopData = async (id) => {
    try {
      setLoader(true);

      let shopData = await API.API_Calls.NGO.findShopByBranchId({
        branch_id: id,
      });
      if (shopData.withError === true) {
        dispatch(SetToast(API.getErrorMessage(shopData.errorCode), 'danger'));
      } else {
        setShopData(shopData.body);
      }
      setLoader(false);
    } catch (e) {
      dispatch(
        SetToast(API.getErrorMessage(e.errorCode || e.header.status), 'danger')
      );
    }
  };

  const getMenuListItem = async (id, categoryId) => {
    if (categoryId === undefined) {
      setActiveTab('all');
    } else {
      setActiveTab(categoryId);
    }

    const categId = categoryId ? categoryId?.toString() : null;
    setIsLoadingItems(true);
    pagination.current = {
      ...pagination.current,
      currentPage: 1,
      canLoadMore: true,
    };

    try {
      const response = await API.API_Calls.NGO.fetchMenuItems({
        paginated: 1,
        category_id: categId,
        limit: pagination.current.pageSize,
        page: pagination.current.currentPage,
        vendor_id: props.route.params.vendor_id,
        branch_id: id,
      });

      if (shopData.withError === true) {
        dispatch(SetToast(API.getErrorMessage(shopData.errorCode), 'danger'));
      } else {
        setMenuItem(response.body);
      }
    } catch (e) {
      dispatch(
        SetToast(API.getErrorMessage(e.errorCode || e.header.status), 'danger')
      );
    }

    setIsLoadingItems(false);
    setMenuLoading(false);
  };

  const loadMore = async () => {
    if (pagination.current.canLoadMore === false || isLoadingItems) {
      return;
    }

    setIsLoadingItems(true);
    pagination.current = {
      ...pagination.current,
      currentPage: pagination.current.currentPage + 1,
    };

    try {
      let result = await API.API_Calls.NGO.fetchMenuItems({
        category_id: activeTab === 'all' ? null : activeTab,
        limit: pagination.current.pageSize,
        paginated: 1,
        page: pagination.current.currentPage,
        vendor_id: props.route.params.vendor_id,
        branch_id: branch_id,
      });

      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        pagination.current = {...pagination.current, canLoadMore: false};
      } else if (!result.body?.length) {
        pagination.current = {...pagination.current, canLoadMore: false};
      } else {
        setMenuItem([...menuItem, ...result.body]);
      }
    } catch (e) {
      dispatch(
        SetToast(API.getErrorMessage(e.errorCode || e.header.status), 'danger')
      );
    }

    setIsLoadingItems(false);
  };

  const getCategories = async () => {
    try {
      setLoader(true);
      let categories = await API.API_Calls.NGO.fetchMenuCategories({
        paginated: 1,
        limit: 100,
        page: 1,
        vendor_id: props.route.params.vendor_id,
        branch_id: branch_id,
        with_products: 1,
      });

      if (categories.withError === true) {
        dispatch(SetToast(API.getErrorMessage(categories.errorCode), 'danger'));
      } else {
        setCategories(categories.body);
      }

      setLoader(false);
    } catch (e) {
      setLoader(false);
      dispatch(
        SetToast(
          API.getErrorMessage(e.errorCode || e.header.status, e),
          'danger'
        )
      );
    }
  };

  const onClose = () => {
    // setShopData(null);
    // setMenuItem([]);
    navigation.goBack();
  };

  const openMenu = (menu_id) => {
    shopData.isopen
      ? navigation.navigate(ModalRoutes.NGO.ITEM_DETAILS, {
          menu_id,
          shopData,
        })
      : branchClosedRef.current.open();
  };

  const openCartManagement = () => {
    navigation.navigate(ModalRoutes.NGO.CART_MANAGEMENT);
  };

  const changeBranch = () => {
    branchClosedRef.current.close();
    navigation.navigate(ModalRoutes.NGO.BRANCH_LIST_MAP, {
      shopData,
      updateBranch,
    });
  };

  const renderItem = ({item, index}) => {
    const itemCartQuantity = cart?.items?.reduce((prev, current) => {
      return (prev += current.menu_id === item.id ? current.qty : 0);
    }, 0);
    return (
      <TouchableOpacity
        {...getTestId(
          'TouchableOpacity.06579ef3-8a4d-4893-89de-5110743535a0.' + index
        )}
        key={`TouchableOpacity.06579ef3-8a4d-4893-89de-5110743535a0.${index}`}
        onPress={openMenu.bind(this, item.id)}
        activeOpacity={1}
        style={styles.productCardButton}>
        <ProductCard
          {...getTestId(
            'ProductCard.0bbd47c1-8145-41aa-9fc2-21adef2d3bbb.' + index
          )}
          index={index}
          key={`ProductCard.${index}`}
          type={itemCartQuantity ? 2 : 10}
          title={i18n.language === 'ar' ? item?.name_ar : item?.name}
          subTitle={
            item.calories !== null
              ? i18n.language === 'en'
                ? t('foodPickup.cal') + ' ' + item.calories
                : item.calories + ' ' + t('foodPickup.cal')
              : ''
          }
          hasOffer={item?.has_offer}
          offerMessage={undefined}
          amount={{
            amount:
              item?.price_before > item?.price
                ? item?.price_before
                : item?.price,
          }}
          specialPrice={item?.price_before > item?.price ? item?.price : null}
          img={item.img}
          quantity={itemCartQuantity}
        />
      </TouchableOpacity>
    );
  };

  const listHeader = React.useMemo(() => {
    const close_hour = parseInt(shopData?.closure_time?.closes_in) - 12;
    let closed =
      Math.abs(close_hour) +
      ':' +
      shopData?.closure_time?.closes_in?.substr(3, 5);
    return (
      <>
        <View
          {...getTestId('View.83e19c40-91ce-42ed-b13a-e56cbe4157ed')}
          style={styles.coverImageContainer}>
          <FastImage
            {...getTestId('FastImage.1125ff14-ce8c-4631-8e8e-bac7f36d7604')}
            fallback={true}
            style={styles.coverImage}
            source={{
              uri: shopData?.cover_image_path,

              priority: FastImage.priority.high,
            }}
            resizeMode={FastImage.resizeMode.cover}
            defaultSource={require('src/assets/img/defaultImgOption1.png')}
          />
        </View>
        <View
          {...getTestId('View.263f333e-51f5-46d8-bb3d-97b63f115f33')}
          style={styles.avatarContainer}>
          <View
            {...getTestId('View.32a7f20d-3e6a-4827-8782-1ad6aa0740cc')}
            style={{
              flexDirection: 'column',
            }}>
            <Avatar size={56} type={'img'} name={shopData?.vendor?.avatar} />
            {shopData?.has_offer === true && (
              <View
                {...getTestId('View.a7dc203b-764d-4e15-8f2c-46f0cb2cdc92')}
                style={{marginTop: 24}}>
                <Tags
                  index={0}
                  text={
                    i18n.language === 'en'
                      ? shopData?.available_offer?.offer_msg?.en
                      : shopData?.available_offer?.offer_msg?.ar
                  }
                  textColor={AppStylesV2.solid_color_10}
                  icon={'offer'}
                  type={'orange'}
                />
              </View>
            )}
          </View>
          <View
            {...getTestId('View.4a05f2bc-7570-4da4-a113-6530acce117a')}
            style={styles.nameContainer}>
            <Text
              {...getTestId('Text.6ec6df16-b0b5-4ee6-9fa4-3ea3a5535cbc')}
              size={24}
              weight={'bold'}
              style={
                shopData?.rate?.show_rating && shopData?.rate?.rate_count
                  ? styles.name
                  : {marginBottom: 6}
              }>
              {i18n.language === 'ar' ? shopData?.name_ar : shopData?.name}
            </Text>
            {shopData?.rate?.show_rating && shopData?.rate?.rate_count ? (
              <View
                {...getTestId('View.d34e0cd9-7ad7-42e8-8d2e-d48911592575')}
                style={{
                  flexDirection: 'row',
                  alignContent: 'center',
                  marginBottom: 6,
                }}>
                <View
                  {...getTestId('View.19c6c95f-24d1-419e-b0ec-5e4be6f467e2')}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <IconV2
                    {...getTestId(
                      'IconV2.202e2c34-a24a-479c-a4cd-e164c60ba8af'
                    )}
                    name={'filledStar'}
                    width={14}
                    height={13}
                    style={{marginRight: 3}}
                  />
                  <TextV2
                    {...getTestId(
                      'TextV2.8287c9e8-23ca-4a1a-9b93-855e54518a4f'
                    )}
                    color={AppStylesV2.primary}
                    size={'12'}>
                    {i18n.language === 'ar'
                      ? `(${shopData.rate?.rate_count}) ${
                          Math.round(shopData.rate?.rate_value * 10) / 10
                        }`
                      : `${Math.round(shopData.rate?.rate_value * 10) / 10} (${
                          shopData.rate?.rate_count
                        })`}
                  </TextV2>
                </View>
              </View>
            ) : null}
            <Text
              {...getTestId('Text.2c54d345-1317-4c17-816e-679e79beb567')}
              size={12}
              numberOfLines={1}
              color={AppStylesV2.content_paragraph}
              style={styles.street}>
              {i18n.language === 'ar' ? shopData?.street_ar : shopData?.street}
            </Text>
          </View>
          <View
            {...getTestId('View.faaeb099-1b8b-4c9d-a27b-811036c3852c')}
            style={styles.statusTag}>
            <Tags
              index={1}
              text={
                shopData?.isopen === true
                  ? t('foodPickup.open')
                  : t('foodPickup.closed')
              }
              textSize="12"
              textColor={
                shopData?.isopen === true
                  ? AppStylesV2.content_positive
                  : AppStylesV2.content_negative
              }
              bgColor={shopData?.isopen === true ? '#D5F1E6' : '#f054541A'}
            />
          </View>
        </View>
        <View
          {...getTestId('View.0e27fdd2-92cc-4636-83d9-00aa1633a3b0')}
          style={styles.tagsContainer}>
          <View
            {...getTestId('View.fe109194-202f-47bf-adba-42ba89501765')}
            style={styles.minutesTag}>
            <Tags
              index={2}
              text={`${parseFloat(shopData?.vendor?.prep_time || 0).toFixed(
                0
              )} ${t('foodPickup.minute')}`}
              textColor={AppStylesV2.content_heading}
              textSize="12"
              bgColor="white"
              icon="RestaurantPreparationTime"
            />
          </View>
          <View
            {...getTestId('View.8912550d-3c84-4419-978e-664455c96033')}
            style={styles.distanceTag}>
            <Tags
              index={3}
              text={`${parseFloat(shopData?.distance || 0).toFixed(1)} ${t(
                'foodPickup.km'
              )}`}
              textColor={AppStylesV2.content_heading}
              textSize="12"
              bgColor="white"
              icon="RestaurantPin"
            />
          </View>
          <Tags
            index={4}
            text={
              shopData?.isopen === true
                ? `${t('foodPickup.closeAt')} ${
                    parseInt(shopData?.closure_time?.closes_in) > 12
                      ? parseInt(shopData?.closure_time?.closes_in) -
                        12 +
                        ':' +
                        shopData?.closure_time?.closes_in?.substr(3, 5) +
                        ' ' +
                        t('foodPickup.pm')
                      : (parseInt(shopData?.closure_time?.closes_in) === 0
                          ? 12 +
                            ':' +
                            shopData?.closure_time?.closes_in?.substr(3, 5)
                          : shopData?.closure_time?.closes_in) +
                        ' ' +
                        t('foodPickup.am')
                  }`
                : `${t('foodPickup.openAt')} ${
                    parseInt(shopData?.closure_time?.opens_in) > 12
                      ? parseInt(shopData?.closure_time?.opens_in) -
                        12 +
                        ':' +
                        shopData?.closure_time?.opens_in?.substr(3, 5) +
                        ' ' +
                        t('foodPickup.pm')
                      : shopData?.closure_time?.opens_in +
                        ' ' +
                        t('foodPickup.am')
                  }`
            }
            textColor={AppStylesV2.content_heading}
            textSize="12"
            bgColor="white"
            icon="RestaurantTime"
          />
        </View>

        <View
          {...getTestId('View.8c3e3968-9d20-4cb9-9185-19faba345ac3')}
          style={styles.buttonsContainer}>
          <Button
            type="secondary"
            size="medium"
            icon="Location"
            iconFill={AppStylesV2.primary}
            label={t('foodPickup.change')}
            action={openBranches}
            style={styles.branchChangeButton}
          />

          <Button
            type="secondary"
            size="medium"
            iconFill={'transparent'}
            icon="RestaurantViewDirections"
            label={t('foodPickup.direction')}
            action={() => {
              openGoogleMaps(shopData?.lat, shopData?.lng);
            }}
            style={styles.viewDirectionButton}
          />
        </View>
        <PageDivider
          {...getTestId('PageDivider.db529910-b206-4100-8b74-1c9feb0781a8')}
          style={styles.pageDivider}
        />
        <LastOrder
          {...getTestId('LastOrder.6a336e48-b7bb-417e-a495-ed8808ea015d')}
          branch_id={branch_id}
          shopData={shopData}
        />
        <Text
          {...getTestId('Text.03c68b8e-bd31-4242-a932-981817a9ff2d')}
          size={20}
          style={styles.foodMenuText}>
          {t('foodPickup.foodMenu')}
        </Text>

        <Tabs
          {...getTestId('Tabs.0179b0f8-bb1f-4cc2-9cb4-5eacf170957a')}
          style={styles.tabs}
          onPress={(index) => {
            setActiveTabIndex(index);

            if (!index) {
              getMenuListItem(branch_id);
            } else {
              const item = categories[index - 1];
              getMenuListItem(branch_id, item.id);
            }
          }}
          activeTab={activeTabIndex}
          items={[
            {
              text: t('foodPickup.all'),
            },
            ...categories.map((item) => {
              return {
                text: i18n.language === 'ar' ? item.name_ar : item.name,
              };
            }),
          ]}
        />
      </>
    );
  }, [shopData, categories, activeTab]);
  const listFooter = React.useCallback(() => {
    return (
      <View
        {...getTestId('View.564ccf8a-8dfe-412d-8f9a-59ff926841ce')}
        style={styles.footer}>
        {isLoadingItems && (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.846c125b-f9fe-4a5b-b1a1-e4f3565825c4'
            )}
          />
        )}
      </View>
    );
  }, [isLoadingItems]);

  const navigateToSearchMenus = () => {
    navigation.navigate(ModalRoutes.NGO.MENU_SEARCH, {
      vendor_id: props.route?.params?.vendor_id,
      branch_id: props.route?.params?.id,
      shopData: shopData,
    });
  };
  return (
    <>
      <View
        {...getTestId('View.3f86e1bf-9435-47a4-ba53-c82288e87787')}
        style={styles.mainPageContainer}>
        <View {...getTestId('View.b3344766-93dd-4087-81bb-844d49adc666')}>
          {loading === true || shopData?.length === 0 ? (
            <View
              {...getTestId('View.a5db81aa-fcc5-4c8a-8549-4c4b7c5b03a6')}
              style={[styles.mainContainer, {marginTop: 60}]}>
              <AppHeader
                leftIcon={{
                  icon: 'ArrowLeft',
                  action: onClose,
                }}
              />
              {loading === true ? (
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.724ead94-e082-4fb2-9740-f901d79a5b58'
                  )}
                />
              ) : null}
            </View>
          ) : (
            <>
              <View
                {...getTestId('View.3fb1593f-53ba-49a7-aef4-55111f92c3c7')}
                style={styles.gradientHeaderContainer}>
                <LinearGradient
                  {...getTestId(
                    'LinearGradient.a14aca73-c97a-4544-8a8b-489eaf908d81'
                  )}
                  colors={['#00000080', '#00000000']}
                  style={styles.gradient}>
                  <AppHeader
                    type="ACTION"
                    statusBarStyle="light-content"
                    leftIcon={{
                      icon: 'ArrowLeft',
                      action: onClose,
                    }}
                    rightIcon={[
                      {
                        icon: 'Search',
                        action: navigateToSearchMenus,
                        iconStyle: {marginHorizontal: 4},
                      },
                      {
                        icon: 'RestaurantViewCart',
                        action: openCartManagement,
                        fill: AppStylesV2.background_light,
                        iconBgColor: AppStylesV2.background_light,
                        qty: totalQty === 0 ? null : totalQty,
                      },
                    ]}
                  />
                </LinearGradient>
              </View>
              {cart?.vendor_id === props.route.params.vendor_id ? (
                <NGOCartMenu
                  {...getTestId(
                    'NGOCartMenu.8f24a7aa-a22b-4958-a40b-014fe5015791'
                  )}
                />
              ) : null}
              <View {...getTestId('View.005b5056-1903-40fa-858c-7fe223fc1906')}>
                <FlatList
                  {...getTestId(
                    'FlatList.4da21705-7345-46d6-914b-308863e752f0'
                  )}
                  data={menuItem}
                  contentContainerStyle={{
                    paddingBottom: 100,
                  }}
                  renderItem={renderItem}
                  keyExtractor={(item) => item.id}
                  onEndReached={loadMore}
                  ListHeaderComponent={listHeader}
                  ListFooterComponent={listFooter}
                  onEndReachedThreshold={0.1}
                />
              </View>
            </>
          )}
        </View>
        {/*</PageContainer>*/}
      </View>
      <PopUpCard
        {...getTestId('PopUpCard.95c9cb54-5497-430b-927a-271fc0c900b8')}
        headerText={t('foodPickup.closedBranch')}
        subText={`${t('foodPickup.checkBranch')}\n${t(
          'foodPickup.checkBranch2'
        )}`}
        buttons={[
          {
            label: t('foodPickup.change'),
            action: changeBranch,
          },
        ]}
        ref={branchClosedRef}
        height={250}
      />
    </>
  );
};
