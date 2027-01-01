import * as React from 'react';
import useProductDetailsController from './useProductDetailsController';
import type {AmountsPayload, DigitalProductDetailsProps} from './types';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import StoreFrontButtonSkeleton from 'src/v2/features/marketplace/digital/components/StoreFrontButton/StoreFrontButtonSkeleton';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import Card from 'src/v2/components/atoms/card';
import Image from 'src/v2/components/atoms/media/image';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import Text from 'src/v2/components/atoms/text';
import {useTranslation} from 'react-i18next';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import ProductDetailsCard from 'src/v2/features/marketplace/components/productDetailsCard';
import AmountChip from 'src/v2/features/marketplace/digital/components/AmountChip';

const DigitalProductDetails = ({
  quantity,
  updateQuantity,
  updateCurrentProductDetails,
  productDetails,
  productDetailsMapping,
  setScreenTitle,
  onSharePressed,
  getProductDetails,
  offerDetails,
  setZainVoice,
  zainVoice,
  setPrice,
  sku,
  childSku,
  productSourceType,
  isBottomSheet,
}: DigitalProductDetailsProps) => {
  const {
    focusedProductIndex,
    selectedStoreFrontCode,
    storeFronts,
    onProductFocusedChanged,
    addQuantity,
    setSelectedStoreFrontCode,
    productImageUrl,
    amounts,
    isItemOutOfStock,
    storeFrontProducts,
  } = useProductDetailsController({
    updateQuantity,
    updateCurrentProductDetails,
    productDetails,
    productDetailsMapping,
    quantity,
    setScreenTitle,
    getProductDetails,
    offerDetails,
    setZainVoice,
    zainVoice,
    setPrice,
    sku,
    childSku,
    productSourceType,
  });

  const styles = useStyle(style);
  const productCardScrollViewRef = React.useRef(null);
  const {t} = useTranslation();

  const renderStoreFrontButton = React.useCallback(() => {
    return (
      <Card style={isBottomSheet ? styles.bottomSheetStyle : undefined}>
        <Text
          label={{key:"digitalMarketplace.pleaseSelect"}}
          textSize={'M'}
          skeleton={!storeFronts}
        />
        <PageSpace size={16} />
        {!storeFronts ? (
          <StoreFrontButtonSkeleton />
        ) : (
          <ChoiceBar<string>
            chipsList={storeFronts}
            onPress={(payload: string) => setSelectedStoreFrontCode(payload)}
            initialIndex={storeFronts?.findIndex(
              (storeFront) => storeFront?.payload === selectedStoreFrontCode
            )}
          />
        )}
      </Card>
    );
  }, [isBottomSheet, storeFronts, selectedStoreFrontCode]);

  const renderAmountButtons = React.useCallback(() => {
    return (
      <Card style={isBottomSheet ? styles.bottomSheetStyle : undefined}>
        <Text
          label={{key: "digitalMarketplace.amount"}}
          textSize={'M'}
          skeleton={!amounts}
        />
        <PageSpace size={16} />
        {!amounts ? (
          <StoreFrontButtonSkeleton showImage={false} />
        ) : (
          <AmountChip
            amounts={amounts}
            selectedIndex={focusedProductIndex}
            onAmountPress={onProductFocusedChanged}
          />
        )}
      </Card>
    );
  }, [amounts, focusedProductIndex, onProductFocusedChanged]);

  return (
    <View style={styles.mainContainer}>
      <View style={isItemOutOfStock && styles.reducedOpacity}>
        <Image
          sourceType="image"
          name={productImageUrl}
          style={[styles.productImage, {height: getScreenHight() * 0.28}]}
          resizeMode="contain"
          skeleton={!productImageUrl}
        />
      </View>
      <PageSpace size={16} />
      <View style={[styles.content]}>
        <ProductDetailsCard
          scrollViewRef={productCardScrollViewRef}
          product={productDetails}
          quantity={quantity}
          addQuantity={addQuantity}
          onSharePressed={onSharePressed}
          offerDetails={offerDetails}
          zainVoice={zainVoice}
          containerStyle={isBottomSheet ? styles.bottomSheetStyle : undefined}
        />
      </View>
      {/* <View style={isItemOutOfStock && styles.reducedOpacity}> */}
      <View>
        <PageSpace size={16} />
        {renderStoreFrontButton()}
        <PageSpace size={16} />
        {renderAmountButtons()}
      </View>
    </View>
  );
};

export default DigitalProductDetails;
