import * as React from 'react';
import {useCallback} from 'react';
import {FlatList, View} from 'react-native';
import style from './styles';
import {initialPlaceHolders} from 'src/v2/features/marketplace/digital/util';
import type {CategoriesListProps} from './types';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {DigitalProductPlaceholder} from 'src/v2/features/marketplace/api/marketplace.types';
import ItemOptionButton from './ItemOptionButton';
import {getCategories as getCategoriesUtil} from 'src/v2/features/marketplace/util';
import Text from 'src/v2/components/atoms/text';
export const CategoriesList = ({
  selectedCategoryId,
  onCategoryPressed,
  title,
  productSourceType,
}: CategoriesListProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const [categories, setCategories] = React.useState<
    {id: string; name: string; image: string}[] | DigitalProductPlaceholder[]
  >(initialPlaceHolders.slice(0, 5));

  const isLoading = React.useMemo(
    () => categories.some((category) => category?.placeholder),
    [categories]
  );

  const getCategories = useCallback(async () => {
    try {
      const utilCategories = await getCategoriesUtil({
        mainMenu: true,
        productSourceType,
        selectedCategoryId,
      });
      if (utilCategories.length > 0) {
        setCategories(utilCategories);
      }
    } catch (e) {
      console.log('error get categories dmp split: ', e);
    }
  }, [productSourceType, selectedCategoryId]);

  React.useEffect(() => {
    getCategories();
  }, [getCategories]);

  const renderItem = useCallback(
    ({item, index}: {item: Record<string, any>; index: number}) => {
      const isSelected =
        Boolean(selectedCategoryId) &&
        selectedCategoryId?.toString?.() === item?.id?.toString?.();

      return (
        <ItemOptionButton
          index={index}
          item={item}
          onOptionPressed={onCategoryPressed}
          isSelected={isSelected}
          isLoading={isLoading}
        />
      );
    },
    [isLoading, onCategoryPressed, selectedCategoryId]
  );

  const renderContent = useCallback(() => {
    return (
      <FlatList
        contentContainerStyle={[styles.rowAlignedCenter, styles.ph32]}
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
      />
    );
  }, [styles.rowAlignedCenter, styles.ph32, categories, renderItem]);

  return (
    <View>
      {title && (
        <Text
          label={title}
          textSize="L"
          color={AppStylesV2.content_body}
          style={[styles.mb16, styles.pageSides]}
        />
      )}

      {renderContent()}
    </View>
  );
};

export default CategoriesList;
