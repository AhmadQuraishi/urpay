
import * as React from 'react';
import useProductDetailsController from './useProductDetailsController';
import type {PhysicalProductDetailsProps} from './types';
import {View} from 'react-native';
import ProductImagesSlider from 'src/v2/features/marketplace/physical/components/ProductImagesSlider';
import ProductDetailsWithControls from 'src/v2/features/marketplace/physical/components/ProductDetailsWithControls';
import ProductTechnicalSpecs from 'src/v2/features/marketplace/physical/components/ProductTechnicalSpecs';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import ProductDetailsCard from 'src/v2/features/marketplace/components/productDetailsCard';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import {useTranslation} from 'react-i18next';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import ColorSelector from 'src/v2/features/marketplace/components/ColorSelector';

const PhysicalProductDetails = ({
  quantity,
  updateQuantity,
  updateCurrentProductDetails,
  productDetails,
  setScreenTitle,
  onSharePressed,
  setPrice,
  sku,
  childSku,
  productSourceType,
  isBottomSheet = false,
}: PhysicalProductDetailsProps) => {
  const {
    selectedOptions,
    specs,
    otherOptions,
    productMainImages,
    onProductVariationSelected,
    addQuantity,
    onSelectColor,
    is_in_stock,
    availableColors,
    selectedColorIndex,
  } = useProductDetailsController({
    quantity,
    updateQuantity,
    updateCurrentProductDetails,
    productDetails,
    setScreenTitle,
    setPrice,
    sku,
    childSku,
    productSourceType,
  });
  const {t} = useTranslation();
  const styles = useStyle(style);
  if (!productDetails) {
    //mhd TODO add skelton placeholder
    return null;
  }
  return (
    <View style={styles.container}>
      <View style={is_in_stock === false && styles.reducedOpacity}>
        <ProductImagesSlider images={productMainImages} />
      </View>
      <ProductDetailsCard
        product={productDetails}
        quantity={quantity}
        addQuantity={addQuantity}
        onSharePressed={onSharePressed}
        offerDetails={{} as any}
        zainVoice={{} as any}
        containerStyle={isBottomSheet ? styles.bottomSheetStyle : undefined}
      />
      {availableColors && (
        <Card style={isBottomSheet ? styles.bottomSheetStyle : undefined}>
          <Text label={t('neopStore.ItemDets.Section4')} textSize="M" />
          <PageSpace size={16} />
          <ColorSelector
            data={availableColors}
            multiplySize={1}
            selectedIndex={selectedColorIndex ?? -1}
            onSelectColor={onSelectColor}
            colorsContainerStyles={
              is_in_stock === false ? styles.reducedOpacity : {}
            }
          />
        </Card>
      )}
      <ProductDetailsWithControls
        productDetails={productDetails}
        selectedOptions={selectedOptions}
        onOptionSelected={onProductVariationSelected}
        optionsGroup={otherOptions}
        containerStyle={isBottomSheet ? styles.bottomSheetStyle : undefined}
      />
      <ProductTechnicalSpecs
        specs={specs}
        containerStyle={isBottomSheet ? styles.bottomSheetStyle : undefined}
      />
    </View>
  );
};

export default PhysicalProductDetails;
