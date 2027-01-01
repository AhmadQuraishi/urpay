// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import _ from 'lodash';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, StyleSheet, TouchableOpacity} from 'react-native';

import {ProductCard} from 'src/components/foodPickupComponents/productCard';
import SwipeableContainer from 'src/components/swipeableContainer';
import useFoodPickupCart from 'src/hooks/useFoodPickupCart';
import {ModalRoutes} from 'src/routes/RoutesList';
import RemoveItemModal from './removeItemModal';
import {AppStylesV2} from 'src/AppV2.style';
type Props = {
  setItems: (items: any) => {},
  items: any[],
  totals: any,
  vendorId: string,
  branchId: string,
};

const SwipeableItems = (props: Props): any => {
  const {items, setItems, totals, vendorId, branchId} = props;
  const {t, i18n} = useTranslation();
  const selectedItemIndexRef = React.useRef();
  const modalRef = React.useRef();
  const navigation = useNavigation();
  const {removeCart} = useFoodPickupCart();

  const renderItem = ({item, index}) => {
    let addonsStr = '';

    if (item?.addons?.length > 0) {
      for (let addon of item.addons) {
        if (i18n.language === 'ar') {
          addonsStr =
            addonsStr +
            `${addon?.name_ar} ${addon?.qty > 1 ? addon?.qty + 'x' : ''}${
              item?.addons[item.addons?.length - 1]?.id === addon.id
                ? '.'
                : ', '
            }`;
        } else {
          addonsStr =
            addonsStr +
            `${addon?.qty > 1 ? addon?.qty + 'x' : ''} ${addon?.name_en}${
              item?.addons[item.addons?.length - 1]?.id === addon.id
                ? '.'
                : ', '
            }`;
        }
      }
    }

    const price_before_discount =
      totals?.cartItems?.[index]
        ?.total_item_price_before_discount_with_all_addons;
    const price_after_discount =
      totals?.cartItems?.[index]
        ?.total_item_price_after_discount_with_all_addons;
    return (
      <TouchableOpacity
        {...getTestId(
          'TouchableOpacity.44ede0fb-82ef-4600-99a2-914b5b99fbb5.' + index
        )}
        activeOpacity={1}
        onPress={() => {
          openItemDetails(item.menu_id, item.cartItemId);
        }}
        style={styles.listItemContainer}>
        <SwipeableContainer
          index={index}
          text={t('FoodPickup.Cart.DeleteItem')}
          icon="Trash"
          onClick={() => {
            selectedItemIndexRef.current = index;
            modalRef.current?.open(items[index]);
          }}>
          <ProductCard
            {...getTestId(
              'ProductCard.b3973740-aa15-4c39-afc6-c180646c9cf3' + index
            )}
            index={index}
            key={`ProductCard.${index}`}
            type={1}
            title={i18n.language === 'ar' ? item?.name_ar : item?.name}
            subTitle={addonsStr}
            qtyComponent={{
              qty: item.qty,
              incrementItem: () => incrementItem(index),
              decrementItem: () => decrementItem(index),
              showLeftBtn: true,
            }}
            quantity={item.qty}
            img={item.img}
            amount={{
              amount:
                price_before_discount > price_after_discount
                  ? price_before_discount
                  : price_after_discount,
            }}
            specialPrice={
              price_before_discount > price_after_discount
                ? price_after_discount
                : null
            }
          />
        </SwipeableContainer>
      </TouchableOpacity>
    );
  };

  const deleteItem = (index) => {
    const allItems = items;
    allItems?.splice(index, 1);
    setItems(allItems);
  };

  const incrementItem = (index) => {
    const allItems = items;
    allItems[index].qty++;
    setItems(allItems);
  };

  const decrementItem = (index) => {
    const allItems = items;

    if (allItems[index]?.qty === 1) {
      selectedItemIndexRef.current = index;
      modalRef.current?.open(items[index]);
    } else {
      allItems[index].qty--;
    }

    setItems(allItems);
  };

  const openItemDetails = (itemID, cartItemId) => {
    navigation.navigate(ModalRoutes.NGO.ITEM_DETAILS, {
      menu_id: itemID,
      cartItemId,
      branchId,
      vendorId,
    });
  };

  const removeItem = () => {
    if (!isNaN(selectedItemIndexRef.current)) {
      const allItems = items;
      allItems.splice(selectedItemIndexRef.current, 1);
      selectedItemIndexRef.current = undefined;
      setItems(allItems);
    }
  };

  return (
    <>
      <FlatList
        {...getTestId('FlatList.cfba06ef-fe88-4d94-abac-d82399d55004')}
        data={items}
        horizontal={false}
        renderItem={renderItem}
        keyExtractor={(item) => item.menu_id}
        style={styles.flatList}
      />
      <RemoveItemModal
        {...getTestId('RemoveItemModal.e5b99ca4-bfd4-4721-8dbe-d119ed36a2be')}
        ref={modalRef}
        removeItem={removeItem}
      />
    </>
  );
};

const styles = StyleSheet.create({
  flatList: {
    marginHorizontal: 16,
  },
  listItemContainer: {
    marginBottom: 8,
  },
  swipeRightMain: {
    backgroundColor: AppStylesV2.background_negative,
    width: '40%',
    justifyContent: 'center',
    marginBottom: 1,
  },
  swipeRightClick: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  remove: {
    marginHorizontal: AppStylesV2.page_padding,
    fontSize: 15,
    fontWeight: 'bold',
    color: AppStylesV2.content_inverted,
  },
  animatedView: {
    // flex: 1,
    flexDirection: 'row',
    minHeight: 100,
    alignItems: 'center',
    backgroundColor: AppStylesV2.background_light,
  },
  details: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    flex: 1,
    paddingLeft: 20,
  },
  btn: {
    borderRadius: 100,
    borderColor: AppStylesV2.content_heading,
    backgroundColor: AppStylesV2.secondary_yellow,
    padding: 4,
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  itemsDivider: {
    marginHorizontal: AppStylesV2.page_padding,
    borderBottomWidth: 1,
    borderBottomColor: AppStylesV2.border_default,
  },
  Card: {
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
    paddingHorizontal: AppStylesV2.page_padding,
  },
  addon: {
    backgroundColor: AppStylesV2.background_light,
  },
});
export default SwipeableItems;
