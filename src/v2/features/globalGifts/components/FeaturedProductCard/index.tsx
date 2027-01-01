import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import Image from 'src/v2/components/atoms/media/image';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';

import type {GiftsendaGiftOffering} from 'src/v2/features/globalGifts/api/types';

export interface IFeaturedProduct {
  id: string;
  imageUrl: string;
  titleLabel: LabelTranslationType;
  categoryLabel: LabelTranslationType;
  priceLabel: LabelTranslationType;
  amount: number;
  currency: string;
  shipping?: number;
  offering?: GiftsendaGiftOffering;
}

export interface IFeaturedProductCardProps {
  product: IFeaturedProduct;
  onPress?: (product: IFeaturedProduct) => void;
}

const FeaturedProductCard: React.FC<IFeaturedProductCardProps> = ({
  product,
  onPress,
}) => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const handlePress = useMemo(
    () => (onPress ? () => onPress(product) : undefined),
    [onPress, product]
  );

  return (
    <Card onPress={handlePress} style={viewStyle.container}>
      <View style={viewStyle.imageWrapper}>
        <Image name={product.imageUrl} style={viewStyle.image} resizeMode="cover" />
      </View>
      <View style={viewStyle.infoWrapper}>
        <View style={viewStyle.textGroup}>
          <Text
            label={product.titleLabel}
            textSize="S"
            weight="bold"
            numberOfLines={2}
            style={viewStyle.title}
          />
          <Text
            label={product.categoryLabel}
            textSize="XS"
            weight="light"
            numberOfLines={1}
            color={AppStylesV2.content_paragraph}
            style={viewStyle.category}
          />
        </View>
        <View style={viewStyle.priceGroup}>
          <Text
            label={product.priceLabel}
            textSize="XXS"
            weight="light"
            color={AppStylesV2.content_paragraph}
          />
          <AmountLabel
            amount={product.amount}
            currency={product.currency}
            amountSize="S"
            currencySize="S"
            decimalSize="S"
            textColor={AppStylesV2.content_body}
          />
        </View>
      </View>
    </Card>
  );
};

export default React.memo(FeaturedProductCard);
