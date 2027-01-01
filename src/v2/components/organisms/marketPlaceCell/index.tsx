import React, {useCallback, useMemo, useState} from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import Card from 'src/v2/components/atoms/card';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import FastImage from 'react-native-fast-image';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import BlurView from 'src/v2/components/atoms/blurView';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {t} from 'i18next';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {Product} from 'src/v2/features/dashboard/items/sections/store/types';

interface IProductShowcaseProps {
  product: Product;
  onPress?: (item?: Product | undefined, index?: number) => void;
  style?: StyleProp<ViewStyle>;
  handleFavorite?: (item: Product) => void;
}
const MarketPlaceCell: React.FC<IProductShowcaseProps> = ({
  product: {name, bestseller_rank, categories, image, price},
  product,
  onPress,
  handleFavorite,
  style,
}) => {
  const viewStyle = useStyle(styles);
  const defaultImage = require('src/assets/img/defaultImgOption1.png');

  const categoryName = categories?.[0]?.name;
  const [isProductFavorite, setIsFavorite] = useState(false); // 🔐 Internal state

  const toggleFavorite = useCallback(
    (item: Product) => {
      setIsFavorite((prev) => !prev);
      handleFavorite?.(item);
    },
    [handleFavorite, product]
  );

  // const {finalPrice} = Util.Functions.calculatePrice(
  //   item?.special_from_date,
  //   item?.special_to_date,
  //   discount_rate,
  //   price
  // );

  const combinedStyle = useMemo(() => {
    return [viewStyle.mainContainer, style];
  }, [viewStyle.mainContainer, style]);

  return (
    <Card
      style={combinedStyle}
      onPress={() => {
        onPress?.(product);
      }}>
      <View style={viewStyle.firstSection}>
        <FastImage
          source={image ? {uri: image} : defaultImage}
          style={viewStyle.image}
          resizeMode="center"
        />

        {/* Top Section: Badge and Favorite Icon */}
        <View style={viewStyle.topSection}>
          <BlurView
            blurAmount={4}
            style={{
              borderRadius: 16,
            }}>
            <View style={viewStyle.badge}>
              <Text
                label={bestseller_rank + ' in App Store'}
                textSize="XXS"
                weight="bold"
                color={viewStyle.badge.color}
              />
            </View>
          </BlurView>

          {handleFavorite && (
            <Button
              iconName={'Heart'}
              type={isProductFavorite ? 'icon_secondary' : 'secondary_default'}
              appearance="button_small"
              onPress={() => toggleFavorite(product)}
            />
          )}
        </View>
      </View>

      <View style={viewStyle.secondSection}>
        <View style={viewStyle.sectionContiner}>
          <View style={viewStyle.titleSubTitle}>
            <Title label={{key: name}} textSize="S" numberOfLines={1} />
            <SubTitle
              label={{key: categoryName}}
              textSize="XS"
              numberOfLines={1}
            />
          </View>

          <View style={viewStyle.amounts}>
            <SubTitle
              label={{key: t('DigitalPro.All.Label2', 'Starting From')}}
              textSize="XXS"
            />

            <AmountLabel
              amount={price}
              amountSize="S"
              currencySize="S"
              decimalSize="S"
              textColor={viewStyle.amount.color}
            />
          </View>
        </View>
      </View>

      {/* <View style={viewStyle.thirdSection}>
        <Icon name="Close" fill="red" />
      </View> */}
    </Card>
  );
};

export default React.memo(MarketPlaceCell);
