//@flow

import React from 'react';
import {View} from 'react-native';
import {OrderDetailsCard} from 'src/v2/features/marketplace/digital/components/OrderDetailsCard';
import {
  canReorderOldOrder,
  navigateToProductListing,
} from 'src/v2/features/marketplace/digital/util';
import {style} from './styles';
import useController from './useController';
import Text from 'src/v2/components/atoms/text';
import {MarketplaceListingTemplate} from 'src/v2/features/marketplace/digital/util/types';
import {useStyle} from 'src/Theme/useStyle';
import OrderRequestType from 'src/v2/features/marketplace/physical/components/OrderRequestType';
import OrderDetailsCardHeader from 'src/v2/features/marketplace/physical/components/OrderDetailsCardHeader';
import {getActionType, getIsGiftMode} from 'src/v2/features/marketplace/util';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useHeaderActions from 'src/v2/features/marketplace/hooks/useHeaderActions';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';

const MarketPlaceOrderDetails = () => {
  const styles = useStyle(style);
  const {
    t,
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
    requestTypes,
    incrementId,
    giftMode,
    disableReorderInGiftMode,
    orderDetailsData,
    paymentDetailsData,
  } = useController();
  const isPhysicalOrder = (orderDetails?.physicalItems?.length ?? 0) >= 1;
  const {rightActions} = useHeaderActions(['raiseDispute']);
  const physicalItemsCount =
    orderDetails?.physicalItems?.reduce((total, item) => {
      return total + (item.groupedItems ? item.groupedItems.length : 1);
    }, 0) || 0;

  const renderDigitalOrderItem = React.useCallback(
    ({item}) => {
      return (
        <OrderDetailsCard
          orderDetails={item}
          actionType={
            canReorderOldOrder(order) && !disableReorderInGiftMode
              ? 'reorder'
              : 'none'
          }
          onActionPress={() => {
            reOrderItem(item);
          }}
          incrementId={incrementId}
        />
      );
    },
    [disableReorderInGiftMode, incrementId, order, reOrderItem]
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
                actionType={getActionType(groupedItem, order)}
                onActionPress={() => {
                  reOrderItem(groupedItem);
                }}
                reOrdering={groupedItem.item_id == reOrderingItemId}
                onReorder={() => {
                  reOrderItem(groupedItem);
                }}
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
            orderDetails={item}
            actionType={getActionType(item, order)}
            reOrdering={item.item_id == reOrderingItemId}
            onReorder={() => {
              reOrderItem(item);
            }}
          />
        </>
      );
    },
    [order, reOrderItem, reOrderingItemId]
  );
  // const renderExpandingCardItem = React.useCallback(
  //   (
  //     label: string,
  //     value: string,
  //     separator: boolean,
  //     customValueComponent: any = <></>,
  //     withCurrency: boolean = false
  //   ) => {
  //     return (
  //       <>
  //         <View>
  //           <PageSpace size={8} />
  //           <Text
  //             textSize="S"
  //             color={AppStylesV2.content_paragraph}
  //             label={label}
  //           />
  //           <PageSpace size={4} />
  //           {value ? (
  //             <View
  //               style={[
  //                 {
  //                   flexDirection: !languageUtil.isRTL()
  //                     ? 'row-reverse'
  //                     : 'row',
  //                   alignSelf: 'flex-start',
  //                 },
  //               ]}>
  //               <Text
  //                 textSize="S"
  //                 color={AppStylesV2.content_heading}
  //                 label={value}
  //               />
  //               {withCurrency ? (
  //                 <Text
  //                   textSize="S"
  //                   color={AppStylesV2.content_heading}
  //                   label={t('general.sar')}
  //                 />
  //               ) : (
  //                 <></>
  //               )}
  //             </View>
  //           ) : (
  //             <></>
  //           )}
  //           <View>{customValueComponent}</View>
  //         </View>
  //         {separator ? <View style={styles.line} /> : <></>}
  //       </>
  //     );
  //   },
  //   []
  // );
  // return (<ScreenWithScroll>

  // </ScreenWithScroll>)

  // {cartEnabled &&
  //   canReorderOldOrder(order) &&
  //   !disableReorderInGiftMode && (
  //     <Button
  //       style={styles.reorderAllButton}
  //       label={t('ReorderAll.Button')}
  //       action={() => {
  //         reOrderAll();
  //       }}
  //       disabled={
  //         reorderLoader ||
  //         (giftMode?.isGiftMode && orderDetails?.physicalItems?.length > 0)
  //       }
  //       loading={reorderLoader}
  //     />
  //   )}
  const isReorderAllVisable =
    cartEnabled && canReorderOldOrder(order) && !disableReorderInGiftMode;
  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        rightActions: isPhysicalOrder ? rightActions : undefined,
        headerLabel: t('neopStore.ShipDets.Header'),
        subTitleLabel: `${physicalItemsCount !== 0 ? physicalItemsCount : orderDetails?.digitalItems?.length} ${t('PastOrders.Items', 'Items')}`,
      }}
      footerProps={{
        primaryButton: {
          label: t('ReorderAll.Button'),
          onPress: reOrderAll,
          disabled:
            !isReorderAllVisable ||
            reorderLoader ||
            (getIsGiftMode() && orderDetails?.physicalItems?.length > 0),
        },
      }}>
      <View>
        <View>
          {(orderDetails?.physicalItems?.length > 0 ||
            orderDetails.items.some((item) => item.placeholder)) && (
            <View style={styles.list}>
              <View style={styles.listContainer}>
                {/* {renderPhysicalHeader({})} */}
                {orderDetails.physicalItems?.map((item, index) => (
                  <View key={item.item_id || index}>
                    {renderPhysicalOrderItem({item})}
                  </View>
                ))}
              </View>
            </View>
          )}

          {(orderDetails?.digitalItems?.length > 0 ||
            orderDetails.items.some((item) => item.placeholder)) && (
            <>
              <PageSpace size={8} />
              <View style={styles.list}>
                <View style={styles.listContainer}>
                  {(orderDetails.digitalItems || []).map((item, index) => (
                    <View key={item.item_id || Math.random().toString()}>
                      {renderDigitalOrderItem({item, index})}
                    </View>
                  ))}
                </View>
              </View>
            </>
          )}
          <CardDetails
            header={{label: t('PastOrders.OrderDetails', 'Order details')}}
            data={orderDetailsData}
            withCheckBox={false}
            skeleton={orderDetailsData?.length === 0}
            cellType={CellType.KEY_VAL_CELL_VIEW}
          />
          <PageSpace size={16} />
          <CardDetails
            header={{label: t('Digitals.Details.Label3', 'Payment Details')}}
            data={paymentDetailsData}
            withCheckBox={false}
            skeleton={paymentDetailsData?.length === 0}
            cellType={CellType.KEY_VAL_CELL_VIEW}
          />
        </View>
        <PageSpace size={24} />
        <InfoModal
          ref={existingCartRef}
          sheetSize="S"
          isOpen={false}
          titleLabel={{key: 'Digitals.ExistingItems.Title'}}
          messageLabel={{key: 'Digitals.ExistingItems.Des'}}
          icon={{
            name: 'mpInfoV2',
            color: undefined,
            style: undefined,
            backgroundColor: undefined,
            iconSize: undefined,
          }}
          primaryButton={{
            label: {key: 'ContinueShopping.Button'},
            action: () => {
              
              reorderCart(orderDetails?.increment_id, true).then(() => {});
            },
            type: 'primary_default',
          
          }}
          secondaryButton={{
            label: {key: 'ClearCart.Button'},
            action: () => {
              existingCartRef.current?.close();
              // reorderCart(orderDetails?.increment_id, false).then();
            },
            type: 'secondary_default',
          }}
        />
        <InfoModal
          ref={unavailableItemsRef}
          sheetSize="S"
          isOpen={false}
          modalType="default"
          titleLabel={{key: 'Digitals.ItemUnavailable.Title'}}
          messageLabel={{key: 'Digitals.ItemUnavailable.Des'}}
          icon={{
            name: 'Info',
          }}
          primaryButton={{
            label: {key: 'ExploreProducts.Button'},
            action: () => {
              unavailableItemsRef.current?.close();
              navigateToProductListing(
                navigation,
                MarketplaceListingTemplate.SEARCH,
                {
                  sourceScreen: 'OrderDetails',
                }
              );
            },
            type: 'primary_default',
          }}
          secondaryButton={{
            label: {key: 'Back.Button'},
            action: () => {
              unavailableItemsRef.current?.close();
            },
            type: 'secondary_default',
          }}
        />
        <OrderRequestType
          requestTypes={requestTypes}
          requestTypeRef={requestTypeRef}
        />
      </View>
    </ScreenWithScroll>
  );
};

export default MarketPlaceOrderDetails;
