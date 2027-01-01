import React from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import Image from 'src/v2/components/atoms/media/image';
import Text from 'src/v2/components/atoms/text';
import styles from './styles';

interface CategoryItemProps {
  item: any;
  isSelected: boolean;
  onPress: () => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({
  item,
  isSelected,
  onPress,
}) => {
  const viewStyle = useStyle(styles);

  const firstTheme = item.themes?.[0];
  const categoryImage = firstTheme?.themeImageURL || '';

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        viewStyle.categoryButton,
        isSelected ? viewStyle.selectedCategory : viewStyle.unSelectedCategory,
      ]}>
      <Image
        name={categoryImage}
        sourceType="image"
        height={
          isSelected
            ? viewStyle.selectedImageSize
            : viewStyle.unSelectedImageSize
        }
        width={
          isSelected
            ? viewStyle.selectedImageSize
            : viewStyle.unSelectedImageSize
        }
        style={viewStyle.imageStyle}
      />
      <Text
        label={{key: item.giftTypeKey}}
        textSize={'S'}
        align="center"
        weight="light"
        color={viewStyle.content_paragraph}
      />
    </TouchableOpacity>
  );
};

export default React.memo(CategoryItem);
