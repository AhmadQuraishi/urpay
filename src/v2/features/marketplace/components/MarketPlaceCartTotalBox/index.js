// @flow

import * as React from 'react';
import {useCallback, useEffect, useRef, useState} from 'react';
import type {MarketPlaceCartTotalBoxProps} from './types';
import {ActivityIndicator, View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {AmountCurrency} from 'src/components/AmountCurrency';
import style from './styles';
import {useTranslation} from 'react-i18next';
import MarketPlaceCartTotalBoxSkelton from './MarketPlaceCartTotalBoxSkelton';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const MarketPlaceCartTotalBox = ({
  cartTotals,
  label,
  isLoading,
  orderedTotalPrice,
  unavailableItemsCount,
  index,
}: MarketPlaceCartTotalBoxProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {items, items_qty = 0, grand_total = 0} = cartTotals ?? {};
  const [total, setTotal] = useState(grand_total ?? 0);
  const prevGrandTotal = useRef<number>(grand_total);

  const {t} = useTranslation();
  const calculateItemsTotalLocally = useCallback(() => {
    if (Array.isArray(items) && items.length > 0) {
      const itemsLocalTotal = items.reduce((sum, item) => {
        sum += item.price * item.qty;
        return sum;
      }, 0);
      if (itemsLocalTotal !== total) {
        setTotal(itemsLocalTotal);
      }
    }
  }, [items, total]);

  useEffect(() => {
    calculateItemsTotalLocally();
  }, [items_qty]);

  useEffect(() => {
    if (prevGrandTotal !== grand_total) {
      setTotal(grand_total);
      prevGrandTotal.current = grand_total;
    }
  }, [grand_total]);

  const renderContent = React.useCallback(() => {
    return (
      <View
        
        style={styles.totalBox}>
        {label && (
          <Text
            
            size="10"
            color={AppStylesV2.content_paragraph}>
            {label}
          </Text>
        )}
        <View
          
          style={styles.amount}>
          <AmountCurrency
            
            index={0}
            amount={total}
            amountColor={AppStylesV2.content_heading}
            currencyColor={AppStylesV2.content_heading}
            currency={t('digitalMarketplace.sar')}
            amountSize={20}
            currencySize={20}
          />
          {isLoading && (
            <ActivityIndicator
              
            />
          )}
        </View>
        {/* this is commented for this ticket DW-114594 */}
        {/* {checkAndRenderReorderMismatchAmount()} */}
      </View>
    );
  }, [
    styles.totalBox,
    styles.amount,
    label,
    AppStylesV2.content_paragraph,
    AppStylesV2.content_heading,
    total,
    isLoading,
  ]);

  const renderPlaceholder = React.useCallback(() => {
    return (
      <MarketPlaceCartTotalBoxSkelton
        
      />
    );
  }, []);

  const checkAndRenderReorderMismatchAmount = React.useCallback(() => {
    if (
      orderedTotalPrice &&
      orderedTotalPrice !== total &&
      unavailableItemsCount === 0
    ) {
      return (
        <View
          
          style={styles.warningContainer}>
          <IconsV2
            
            name={'CircleInfo'}
            width={16}
            height={16}
            fill={AppStylesV2.content_negative}
            style={styles.mr4}
          />
          <Text
            
            size={'12'}
            weight={'regular'}
            align={'left'}
            color={AppStylesV2.content_negative}
            style={styles.warningText}>
            {t('Digitals.Cart.Hint1')}
          </Text>
        </View>
      );
    }
    return null;
  }, [
    AppStylesV2.content_negative,
    index,
    orderedTotalPrice,
    styles.mr4,
    styles.warningContainer,
    styles.warningText,
    total,
    unavailableItemsCount,
  ]);

  return (
    <View
      
      style={styles.container}>
      <Text
        
        size="20"
        color={AppStylesV2.content_heading}>
        {t('DigitalPro.SelectdItem.Section')}
      </Text>
      <View
        
        style={styles.contentContainer}>
        {cartTotals === null ? renderPlaceholder() : renderContent()}
      </View>
    </View>
  );
};

export default (React.memo(MarketPlaceCartTotalBox): React$AbstractComponent<
  MarketPlaceCartTotalBoxProps,
  void,
>);
