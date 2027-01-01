import * as React from 'react';
import { I18nManager } from 'react-native';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import style from './styles';
import type { CheckoutItemsProps } from './types';
import { digitalCartProductToLandscapeProductType } from 'src/v2/features/marketplace/digital/util';
import Card from 'src/v2/components/atoms/card';
import { DigitalCartProduct } from 'src/v2/features/marketplace/api/marketplace.types';
import View from 'src/v2/components/atoms/view';
import Image from 'src/v2/components/atoms/media/image';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import MarketPlaceCartProductsList from 'src/v2/features/marketplace/components/MarketPlaceCartProductsList';
import { addItemToCart } from 'src/v2/features/marketplace/digital/util/cartUtil';

const defaultImage = 'defaultImgOption1';
const SHEET_HEIGHT = getScreenHight() * 0.8;

const CheckoutItems: React.FC<CheckoutItemsProps> = ({
  products = [],
  onPress,
  itemsRef,
  cart,
  setCart,
  loading,
  setLoading,
}) => {
  // Refs for item quantity management
  const itemsToUpdateQuantities = React.useRef<{
    [key: number]: number;
  } | null>(null);
  const updateItemQuantityDebounce = React.useRef<ReturnType<
    typeof setTimeout
  > | null>(null);
  const removeItemModalRef = React.useRef(null);
  const itemIdToRemove = React.useRef<number | null>(null);

  const showRemoveItemModal = React.useCallback((itemId: number) => {
    itemIdToRemove.current = itemId;
    removeItemModalRef.current?.openModal?.();
  }, []);

  const onItemQuantityLocallyChanged = React.useCallback(
    (itemId: number, newQty: number) => {
      if (!cart?.cart || !cart?.cartTotal) {
        return;
      }

      const updateItemQty = ({
        items,
        items_qty,
      }: {
        items: [{ item_id: number; qty: number }];
        items_qty: number;
      }) => {
        const item = items?.find?.((_item) => _item.item_id === itemId);
        const restItems = items?.filter((_item) => _item.item_id !== itemId);
        let totalItemsQty = items_qty ?? 0;
        if (item && Array.isArray(restItems)) {
          totalItemsQty -= item.qty;
          item.qty = newQty;
          totalItemsQty += newQty;
        }
        return { item, totalItemsQty, restItems };
      };

      const updatedCartTotal = updateItemQty(cart.cartTotal);
      const updatedCart = updateItemQty(cart.cart);

      setCart?.({
        cart: {
          ...cart.cart,
          items_qty: updatedCart.totalItemsQty,
          items: [...updatedCart.restItems, updatedCart.item],
        },
        cartTotal: {
          ...cart.cartTotal,
          items_qty: updatedCartTotal.totalItemsQty,
          items: [...updatedCartTotal.restItems, updatedCartTotal.item],
        },
      });
    },
    [cart, setCart]
  );

  const onUpdateQuantity = React.useCallback(async () => {
    setLoading?.(true);
    const { items, id } = cart?.cart ?? {};
    if (itemsToUpdateQuantities.current) {
      const itemsUpdateQueue = Object.keys(itemsToUpdateQuantities.current).map(
        (itemId) => {
          const itemQuantity =
            itemsToUpdateQuantities.current?.[Number(itemId)];
          const itemToUpdate = items?.find?.(
            (item) => item?.item_id?.toString() === itemId
          );
          if (id && itemToUpdate && itemQuantity) {
            return addItemToCart({
              sku: itemToUpdate.sku,
              quantity: itemQuantity,
              cart: cart?.cart,
            });
          }
          return null;
        }
      );
      try {
        if (itemsUpdateQueue.length > 0) {
          await Promise.allSettled(itemsUpdateQueue);
        }
      } finally {
        itemsToUpdateQuantities.current = null;
        setLoading?.(false);
      }
    }
  }, [cart, setLoading]);

  const onItemQuantityChanged = React.useCallback(
    (itemId: number, newQty: number) => {
      if (loading) {
        return;
      }
      if (newQty === 0) {
        showRemoveItemModal(itemId);
        return;
      }
      onItemQuantityLocallyChanged(itemId, newQty);
      if (itemsToUpdateQuantities.current === null) {
        itemsToUpdateQuantities.current = { [itemId]: newQty };
      } else {
        itemsToUpdateQuantities.current[itemId] = newQty;
      }
      if (updateItemQuantityDebounce.current) {
        clearTimeout(updateItemQuantityDebounce.current);
      }
      updateItemQuantityDebounce.current = setTimeout(() => {
        onUpdateQuantity();
      }, 512);
    },
    [
      onItemQuantityLocallyChanged,
      onUpdateQuantity,
      loading,
      showRemoveItemModal,
    ]
  );
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const displayedProducts = products.slice(0, 4);
  const remainingCount = products.length > 4 ? products.length - 4 : 0;

  const renderItemCard = (item: DigitalCartProduct, index: number) => {
    const product = digitalCartProductToLandscapeProductType(item);
    const imageSource = product?.image_url ? product?.image_url : defaultImage;
    return (
      <View key={`item-${index}`} style={styles.itemCard}>
        <Image name={imageSource} sourceType="image" style={styles.itemImage} />
      </View>
    );
  };

  const renderOverflowCard = () => {
    if (remainingCount === 0) {
      return null;
    }

    return (
      <View style={styles.overflowCard}>
        <Text
          label={`+${remainingCount}`}
          size={16}
          weight={600}
          style={styles.overflowText}
        />
      </View>
    );
  };

  if (!products || products.length === 0) {
    return null;
  }

  return (
    <>
      <Card style={styles.container} onPress={onPress} skeleton={loading}>
        <View style={styles.header}>
          <Text
            label={{ key: 'neopStore.Checkout.Section1' }}
            size={16}
            weight="bold"
            color={AppStylesV2.content_heading}
            style={styles.headerText}
          />
          <Icon
            name="dmpSplit-arrow-right"
            width={16}
            height={16}
            fill={AppStylesV2.content_heading}
            style={I18nManager.isRTL ? {transform: [{rotate: '180deg'}]} : undefined}
          />
        </View>
        <View style={styles.itemsContainer}>
          {displayedProducts.map((product, index) =>
            renderItemCard(product, index)
          )}
          {renderOverflowCard()}
        </View>
      </Card>
      <BottomSheet
        ref={itemsRef}
        // maxHeight={SHEET_HEIGHT}
        // snapPoint={SHEET_HEIGHT}
        style={{ paddingHorizontal: AppStylesV2.page_padding }}
        // title={{ key: 'Items' }} //TODO: translate
        // subtitle={{ key: 'All items in your cart' }} //TODO: translate
        title={{key:'digitalMarketplace.checkout.popup.items.title'}}//{t('TODO:', 'Items')}
        subtitle={{key: "digitalMarketplace.checkout.popup.items.subtitle"}}//{t('TODO:', 'All items in your cart')}
        sheetSize='M'
      >
        <MarketPlaceCartProductsList
          data={products}
          onItemQuantityChanged={onItemQuantityChanged}
        />
      </BottomSheet>
    </>
  );
};

export default CheckoutItems;
