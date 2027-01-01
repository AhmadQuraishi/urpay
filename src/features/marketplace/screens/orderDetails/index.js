//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, ScrollView} from 'react-native';
import Button from 'src/components/ButtonV2';
import Card from 'src/components/CardV2';
import ExpandingCardWitDetails from 'src/components/expandingCardWithDetails';
import {ListView} from 'src/components/ListView';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from 'src/components/SuccessNewContainer';
import {OrderDetailsCard} from 'src/features/marketplace/digital/components/OrderDetailsCard';
import {ScreenContainer} from 'src/features/marketplace/digital/components/ScreenContainer';
import {
  canReorderOldOrder,
  formateDate,
  navigateToProductListing,
} from 'src/features/marketplace/digital/util';
import {PageSpace, TextV2} from 'urpay/components';
import {Util} from 'urpay/utils/index';
import {style} from './styles';
import useController from './useController';
import MarketPlaceOrderStatus from 'src/features/marketplace/components/OrderStatus';
import Text from 'src/components/TextV2/TextV2';
import {MarketplaceListingTemplate} from 'src/features/marketplace/digital/util/types';
import {useStyle} from 'src/Theme/useStyle';
import OrderRequestType from 'src/features/marketplace/physical/components/OrderRequestType';
import OrderDetailsCardHeader from 'src/features/marketplace/physical/components/OrderDetailsCardHeader';
import languageUtil from 'urpay/utils/languageUtil';
import {getActionType} from 'src/features/marketplace/util';
import MarketPlaceRoutesList from 'src/features/marketplace/routes/RoutesList';
import {useRoute} from '@react-navigation/core';
import type {Node} from 'react';

type Props = {
  isHelpCenterRoute?: boolean,
  onItemSelect?: (item: any) => Promise<void> | void,
  customListHeaderTitle?: string,
  customHeaderTitle?: string,
  selectedOrder?: any,
  selectedItems?: any[],
  onItemsSelected?: (item: any) => void,
  onCancelPress?: () => void,
  renderFooter?: () => React.Node,
};

const MarketPlaceOrderDetails = (componentProps: Props = {}): Node => {
  const styles = useStyle(style);
  const routeParams = useRoute<Props>() || {};
  // Merge component props with route params (component props take priority)
  const params = {...routeParams, ...componentProps};
  const {
    t,
    productNames,
    serialNumber,
    partnerName,
    reOrderingItemId,
    reOrderItem,
    cartEnabled,
    order,
    reOrderAll,
    reorderLoader,
    orderDetails,
    existingCartRef,
    unavailableItemsRef,
    requestTypeRef,
    navigation,
    reorderCart,
    onRLeftIconPress,
    requestTypes,
    AppStylesV2,
    deliveryLocation,
    getFormattedTotalAmount,
    incrementId,
    giftMode,
    disableReorderInGiftMode,
    isItemSelected,
    handleItemSelection,
    selectedVoucher,
  } = useController({
    isHelpCenterRoute: params?.isHelpCenterRoute,
    selectedOrder: params?.selectedOrder,
    order: params?.order,
    cartEnabled: params?.cartEnabled,
    onItemsSelected: params?.onItemsSelected,
    selectedItems: params?.selectedItems,
  });

  const renderPhysicalHeader = React.useCallback(
    (item) => {
      const physicalItemsCount =
        orderDetails?.physicalItems?.reduce((total, item) => {
          return total + (item.groupedItems ? item.groupedItems.length : 1);
        }, 0) || 0;

      if (params?.customListHeaderTitle)
        return (
          <TextV2
            {...getTestId('TextV2.4172ab55-6ca7-47a2-8b1b-46b421613624')}
            size="24"
            weight="bold"
            color={AppStylesV2.content_heading}>
            {params.customListHeaderTitle}
          </TextV2>
        );

      return (
        <>
          <TextV2
            {...getTestId('TextV2.4172ab55-6ca7-47a2-8b1b-46b421613624')}
            size={20}
            color={AppStylesV2.content_heading}>
            {t('UrpayStore.Purchased.Sesction1', 'Purchased devices')}
          </TextV2>
          <PageSpace
            {...getTestId('PageSpace.0d5e19c4-042b-4dd6-b45f-a493d3943024')}
            size={8}
          />
          <TextV2
            {...getTestId('TextV2.f577f74f-6c70-449f-bff9-fddd2ca22f8b')}
            size={14}
            color={AppStylesV2.content_paragraph}>
            {`${physicalItemsCount} ${t('PastOrders.Items', 'Items')}`}
          </TextV2>
          <PageSpace
            {...getTestId('PageSpace.6740c398-157b-4cea-a2db-50043c5a8159')}
            size={21}
          />
        </>
      );
    },
    [orderDetails?.physicalItems?.length, params?.customListHeaderTitle]
  );

  const renderDigitalHeader = React.useCallback(() => {
    if (params?.customListHeaderTitle)
      return (
        <TextV2
          {...getTestId('TextV2.4172ab55-6ca7-47a2-8b1b-46b421613624')}
          size="24"
          weight="bold"
          color={AppStylesV2.content_heading}>
          {params.customListHeaderTitle}
        </TextV2>
      );
    return (
      <>
        <TextV2
          {...getTestId('TextV2.4172ab55-6ca7-47a2-8b1b-46b421613624')}
          size={20}
          color={AppStylesV2.content_heading}>
          {t('UrpayStore.Purchased.Section2', 'Purchased Vouchers')}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.0d5e19c4-042b-4dd6-b45f-a493d3943024')}
          size={8}
        />
        <TextV2
          {...getTestId('TextV2.f577f74f-6c70-449f-bff9-fddd2ca22f8b')}
          size={14}
          color={AppStylesV2.content_paragraph}>
          {`${orderDetails?.digitalItems?.length} ${t('PastOrders.Items', 'Items')}`}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.6740c398-157b-4cea-a2db-50043c5a8159')}
          size={21}
        />
      </>
    );
  }, [orderDetails?.digitalItems?.length, params?.customListHeaderTitle]);

  const renderDigitalOrderItem = React.useCallback(
    ({item, index}) => {
      const handlePress = () => {
        params?.isHelpCenterRoute
          ? handleItemSelection(item)
          : reOrderItem(item);
      };

      return (
        <OrderDetailsCard
          orderDetails={item}
          index={index}
          selected={isItemSelected(item.item_id)}
          actionType={
            params?.isHelpCenterRoute
              ? 'multiSelection'
              : canReorderOldOrder(order) && !disableReorderInGiftMode
                ? 'reorder'
                : 'none'
          }
          onActionPress={handlePress}
          incrementId={incrementId}
        />
      );
    },
    [
      disableReorderInGiftMode,
      params?.isHelpCenterRoute,
      isItemSelected,
      handleItemSelection,
      reOrderItem,
      order,
      incrementId,
    ]
  );

  const renderPhysicalOrderItem = React.useCallback(
    ({item}) => {
      if (item.groupedItems) {
        return (
          <>
            <OrderDetailsCardHeader
              item={{
                item_id: item?.groupedItems[0]?.item_id,
                estimated_delivery:
                  item.groupedItems[0]?.estimate_delivery || '',
                shipment_status:
                  item.groupedItems[0]?.shipment_status ||
                  item.groupedItems[0]?.item_status,
                shipment_number: item.groupedItems[0]?.shipment_number,
              }}
            />

            {item.groupedItems.map((groupedItem, index) => (
              <OrderDetailsCard
                key={`${groupedItem.item_id}_${index}`}
                orderDetails={groupedItem}
                selected={isItemSelected(item.item_id)}
                actionType={getActionType(
                  groupedItem,
                  order,
                  params?.isHelpCenterRoute
                )}
                onActionPress={() => {
                  params?.isHelpCenterRoute
                    ? handleItemSelection(item)
                    : reOrderItem(groupedItem);
                }}
                reOrdering={groupedItem.item_id == reOrderingItemId}
                onReorder={() => reOrderItem(item)}
                isGrouped={item.groupedItems.length > 1}
                isLastInGroup={index === item.groupedItems.length - 1}
              />
            ))}
          </>
        );
      }
      return (
        <>
          <OrderDetailsCardHeader
            item={{
              item_id: item?.item_id,
              estimated_delivery: item.estimate_delivery || '',
              shipment_status: item.shipment_status || item?.item_status,
              shipment_number: item.shipment_number,
            }}
          />

          <OrderDetailsCard
            {...getTestId(
              'OrderDetailsCard.86312761-ada7-418f-8373-a2f3f4ed528b'
            )}
            orderDetails={item}
            selected={isItemSelected(item.item_id)}
            actionType={getActionType(item, order, params?.isHelpCenterRoute)}
            reOrdering={item.item_id == reOrderingItemId}
            onActionPress={() =>
              params?.isHelpCenterRoute && handleItemSelection(item)
            }
            onReorder={() => reOrderItem(item)}
          />
        </>
      );
    },
    [
      order,
      reOrderItem,
      reOrderingItemId,
      isItemSelected,
      params?.isHelpCenterRoute,
      handleItemSelection,
    ]
  );
  const renderExpandingCardItem = React.useCallback(
    (
      label: string,
      value: string,
      separator: boolean,
      customValueComponent: any = <></>,
      withCurrency: boolean = false
    ) => {
      return (
        <>
          <View {...getTestId('View.dcdcc3f7-50fd-4905-87d1-a5844a2431f7')}>
            <PageSpace
              {...getTestId('PageSpace.5df530a3-8043-457b-b706-49cfd61829e3')}
              size={8}
            />
            <TextV2
              {...getTestId('TextV2.66b50c24-28a2-4b18-8081-31d883544c7d')}
              size={14}
              color={AppStylesV2.content_paragraph}>
              {label}
            </TextV2>
            <PageSpace
              {...getTestId('PageSpace.8734a595-852e-4e81-b20a-a7a9ed29a1d3')}
              size={4}
            />
            {value ? (
              <View
                style={[
                  {
                    flexDirection: !languageUtil.isRTL()
                      ? 'row-reverse'
                      : 'row',
                    alignSelf: 'flex-start',
                  },
                ]}>
                <TextV2
                  {...getTestId('TextV2.49c86c8a-2f17-4216-9bb3-e5ef5085b9e0')}
                  size={14}
                  color={AppStylesV2.content_heading}>
                  {value}
                </TextV2>
                {withCurrency ? (
                  <TextV2
                    {...getTestId(
                      'TextV2.Currency.49c86c8a-2f17-4216-9bb3-e5ef5085b9e0'
                    )}
                    size={14}
                    color={AppStylesV2.content_heading}>
                    {t('general.sar')}
                  </TextV2>
                ) : (
                  <></>
                )}
              </View>
            ) : (
              <></>
            )}
            <View {...getTestId('View.15de15a6-d443-4906-8efb-d6a334c2a878')}>
              {customValueComponent}
            </View>
          </View>
          {separator ? (
            <View
              {...getTestId('View.294439f6-9b47-487d-947c-91a4ef52608b')}
              style={styles.line}
            />
          ) : (
            <></>
          )}
        </>
      );
    },
    []
  );

  // Build endActions array for ScreenContainer header
  const endActions = React.useMemo(() => {
    if (params?.onCancelPress) {
      return [
        {
          icon: 'Cancel',
          onPress: params.onCancelPress,
        },
      ];
    }
    return [
      {
        icon: 'CrossV4',
        onPress: () =>
          navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE, {
            activeTab: 1,
          }),
      },
    ];
  }, [params?.onCancelPress, navigation]);

  return (
    <ScreenContainer
      {...getTestId('ScreenContainer.d38edddf-8b44-4ae8-b465-5312dbf3245a')}
      title={
        params?.customHeaderTitle ??
        t('PastOrders.OrderDetails', 'Order details')
      }
      leftIcon={{
        icon: orderDetails?.physicalItems?.length >= 1 ? 'ThreeDots' : 'Back',
        action:
          orderDetails?.physicalItems?.length >= 1
            ? onRLeftIconPress
            : () => navigation.goBack(),
      }}
      endActions={endActions}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View {...getTestId('View.9bdc403c-6170-4122-828a-0d93592d19f9')}>
          {(orderDetails?.physicalItems?.length > 0 ||
            orderDetails.items.some((item) => item.placeholder)) && (
            <ListView
              {...getTestId('ListView.3de55987-912a-48b7-b05d-23d78d8a78f0')}
              data={orderDetails.physicalItems}
              renderHeader={renderPhysicalHeader}
              onRefresh={() => {}}
              isScrollEnabled={true}
              renderComponent={renderPhysicalOrderItem}
              listStyle={styles.list}
              listContainerStyle={styles.listContainer}
              keyExtractor={(item) => item.item_id}
              isSectionList={false}
              isNoLineSeperater={true}
              ListEmptyComponent={<></>}
              onLoadMore={() => {}}
            />
          )}
          {(orderDetails?.digitalItems?.length > 0 ||
            orderDetails.items.some((item) => item.placeholder)) && (
            <>
              <PageSpace
                {...getTestId('PageSpace.6f2f2044-64e1-4fd3-94ee-008f00e10390')}
                size={8}
              />
              <ListView
                data={orderDetails.digitalItems || []}
                renderHeader={renderDigitalHeader}
                onRefresh={() => {}}
                isScrollEnabled={true}
                renderComponent={renderDigitalOrderItem}
                listStyle={styles.list}
                listContainerStyle={styles.listContainer}
                keyExtractor={(item) =>
                  item.item_id || Math.random().toString()
                }
                isSectionList={false}
                isNoLineSeperater={true}
                ListEmptyComponent={<></>}
                onLoadMore={() => {}}
              />
            </>
          )}
          <Card
            style={{display: params?.isHelpCenterRoute ? 'none' : undefined}}
            withShadow
            backgroundColor={AppStylesV2.background_light}>
            <ExpandingCardWitDetails
              {...getTestId(
                'ExpandingCardWitDetails.f8f6f166-0f39-4aa0-8cd4-06f61fa1ef32'
              )}
              title={t('PastOrders.OrderDetails', 'Order details')}
              titleTextWeight={'bold'}
              withDivider={false}>
              {renderExpandingCardItem(
                t('PastOrders.OrderId', 'Order ID'),
                `#${order?.increment_id}`,
                true
              )}
              {renderExpandingCardItem(
                t('Digitals.CardMa.Label2', 'Order Status'),
                null,
                true,
                <View
                  {...getTestId('View.31d79c23-0143-4b42-90e6-f553cd881c10')}
                  style={styles.orderStatusContainer}>
                  <MarketPlaceOrderStatus
                    {...getTestId(
                      'DMPOrderStatus.1f2655ab-0137-427d-826f-0ffabc85f4b8'
                    )}
                    status={order?.status}
                    shipmentStatuses={
                      order?.items?.map(
                        (shipment) => shipment?.shipment_status
                      ) || []
                    }
                  />
                </View>
              )}
              {renderExpandingCardItem(
                t('Digitals.CardMa.Label1', 'Product name'),
                null,
                true,
                <View
                  {...getTestId('View.11d83a48-2263-4368-ad6b-e82ce44141b0')}>
                  {productNames?.map((productName, index) => {
                    return (
                      <>
                        <View
                          {...getTestId(
                            'View.42ead1c5-6325-410d-ad3e-40cbc105f451'
                          )}
                          style={styles.namesContainer}>
                          {productNames?.length > 1 ? (
                            <View
                              {...getTestId(
                                'View.3d64376b-6a64-4aa6-8d3a-f936c28af61f'
                              )}
                              style={styles.dot}
                            />
                          ) : (
                            <></>
                          )}
                          <Text
                            {...getTestId(
                              'Text.33da832e-bd82-41c6-8580-9379f2c6dff7'
                            )}
                            size={14}
                            color={AppStylesV2.content_heading}>
                            {productName}
                          </Text>
                        </View>
                        {index != productNames.length - 1 && (
                          <PageSpace
                            {...getTestId(
                              'PageSpace.925c867e-207a-4341-a8c2-1d7b0d394e45'
                            )}
                            size={4}
                          />
                        )}
                      </>
                    );
                  })}
                </View>
              )}
              {serialNumber !== '' &&
                renderExpandingCardItem(
                  t('PastOrders.SerialNumber', 'Serial Number'),
                  serialNumber,
                  true
                )}
              {orderDetails?.physicalItems?.length > 0 &&
                renderExpandingCardItem(
                  t('UrpayStore.OrderDets.Label5', 'Delivery location'),
                  deliveryLocation,
                  true
                )}
              {renderExpandingCardItem(
                t('PastOrders.OrderDate', 'Order Date'),
                formateDate(order.created_at, 'order'),
                orderDetails?.physicalItems?.length > 0 ? true : false
              )}
              {orderDetails?.physicalItems?.length > 0 &&
                renderExpandingCardItem(
                  t('DigitalPro.Tech.Label5', 'Distributed by'),
                  partnerName,
                  false
                )}
            </ExpandingCardWitDetails>
          </Card>
          {!params?.isHelpCenterRoute && (
            <PageSpace
              {...getTestId('PageSpace.1d299918-d5bc-410e-82d3-38d2d79bc3e9')}
              size={10}
            />
          )}
          <Card
            style={{display: params?.isHelpCenterRoute ? 'none' : undefined}}
            withShadow>
            <ExpandingCardWitDetails
              title={t('Digitals.Details.Label3', 'Payment Details')}
              titleTextWeight={'bold'}
              withDivider={false}>
              {orderDetails?.base_discount_amount !== 0 && (
                <>
                  {renderExpandingCardItem(
                    t('Digitals.Payment.Label1', 'Amount'),
                    `${Util.Functions.MoneyFormat(orderDetails?.base_subtotal)}`,
                    true,
                    null,
                    true
                  )}
                  {renderExpandingCardItem(
                    t('Digitals.Discount', 'Discount'),
                    `${Util.Functions.MoneyFormat(
                      orderDetails?.base_discount_amount
                    )}`,
                    true,
                    null,
                    orderDetails?.base_discount_amount !== 0
                  )}
                </>
              )}
              {renderExpandingCardItem(
                t('Digitals.Payment.Label4', 'Total'),
                getFormattedTotalAmount(),
                false,
                null,
                true
              )}
            </ExpandingCardWitDetails>
          </Card>
        </View>
        {!params?.isHelpCenterRoute && (
          <PageSpace
            {...getTestId('PageSpace.1f29fff0-87a7-4620-919c-5375999ba5e3')}
            size={24}
          />
        )}
        <SliderModalV2
          {...getTestId('SliderModalV2.7644e8ff-15e7-4358-9b39-c8f9426a723e')}
          ref={existingCartRef}
          header={undefined}
          maxHeight={346}>
          <View
            {...getTestId('View.53f82c2e-c454-4701-ac66-ac4c78516457')}
            style={styles.existingCartPopupContainer}>
            <TextV2
              {...getTestId('TextV2.e2b86e20-5e3d-473b-af5b-75c3fcbc5da1')}
              size={'24'}
              weight={'regular'}
              align={'center'}>
              {t('Digitals.ExistingItems.Title', 'Existing Items')}
            </TextV2>
            <TextV2
              {...getTestId('TextV2.1f84a8df-5e66-4b2e-9c72-efe90aaee64b')}
              size={'16'}
              weight={'regular'}
              align={'center'}
              style={styles.existingCartText}>
              {t('Digitals.ExistingItems.Des', 'You have items in your cart.')}
            </TextV2>
            <Button
              type={'secondary'}
              size={'large'}
              label={t('ContinueShopping.Button')}
              action={() => {
                existingCartRef.current.close();
                reorderCart(orderDetails?.increment_id, false).then();
              }}
              style={styles.continueShoppingButton}
            />
            <Button
              size={'large'}
              type={'primary'}
              label={t('ClearCart.Button')}
              action={() => {
                existingCartRef.current.close();
                reorderCart(orderDetails?.increment_id, true).then();
              }}
            />
          </View>
        </SliderModalV2>
        <SliderModalV2
          {...getTestId('SliderModalV2.e4677f26-e56f-41df-95cd-77fb71ad19db')}
          ref={unavailableItemsRef}
          header={undefined}
          maxHeight={500}>
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.3afd9e10-c6c1-4bad-b89b-bc67db719934'
            )}
            iconName={'InfoCircle'}
            title={t('Digitals.ItemUnavailable.Title', 'Item Unavailable')}
            message={t('Digitals.ItemUnavailable.Des')}
          />
          <View
            {...getTestId('View.a366d53f-05e5-4156-9676-46c26fa000bf')}
            style={styles.unavailableItemsPopupContainer}>
            <Button
              type={'secondary'}
              size={'large'}
              label={t('Back.Button', 'Back')}
              action={() => unavailableItemsRef.current.close()}
              style={styles.popupBackButton}
            />
            <Button
              size={'large'}
              type={'primary'}
              label={t('ExploreProducts.Button', 'Explore Products')}
              action={() => {
                unavailableItemsRef.current.close();
                navigateToProductListing(
                  navigation,
                  MarketplaceListingTemplate.SEARCH,
                  {
                    sourceScreen: 'OrderDetails',
                  }
                );
              }}
            />
          </View>
        </SliderModalV2>
        <OrderRequestType
          requestTypes={requestTypes}
          requestTypeRef={requestTypeRef}
        />
      </ScrollView>

      {params?.isHelpCenterRoute && !params?.renderFooter && (
        <Button
          style={styles.reorderAllButton}
          label={t('Next.Button')}
          action={() => {
            reOrderAll();
          }}
          disabled={!selectedVoucher}
        />
      )}

      {!params?.isHelpCenterRoute &&
        cartEnabled &&
        canReorderOldOrder(order) &&
        !disableReorderInGiftMode && (
          <Button
            style={styles.reorderAllButton}
            label={t('ReorderAll.Button')}
            action={() => {
              reOrderAll();
            }}
            disabled={
              reorderLoader ||
              (giftMode?.isGiftMode && orderDetails?.physicalItems?.length > 0)
            }
            loading={reorderLoader}
          />
        )}
      {params?.renderFooter && params.renderFooter()}
    </ScreenContainer>
  );
};

export default MarketPlaceOrderDetails;
