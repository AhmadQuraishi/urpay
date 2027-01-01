import React, {useCallback, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Carousel from 'src/v2/components/atoms/carousel';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import Card from 'src/v2/components/atoms/card';
import useController from './controller';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';
import CategoryItem from 'src/v2/features/gift/components/categoryItem';
import {GiftThemeType} from 'src/v2/features/gift/apis/types';

const GiftCategoryScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    giftTypes,
    giftThemes,
    selectedGiftType,
    selectedThemeIndex,
    handleGiftTypeSelect,
    handleThemeTap,
    handleNext,
    themeCarouselRef,
    isSubmitting,
  } = useController();

  // Render theme carousel item - makes selected item bigger with border
  const renderThemeItem = useCallback(
    ({item, index}: {item: GiftThemeType; index: number}) => {
      const isSelected = index === selectedThemeIndex;
      return (
        <Card
          onPress={() => {
            handleThemeTap(index);
          }}
          activeOpacity={0.8}
          style={[
            viewStyle.themeCard,
            isSelected && {
              borderWidth: 3,
              borderColor: viewStyle.border_action,
            },
          ]}>
          <Image
            name={item?.coverImage?.trim()}
            sourceType="image"
            resizeMode="cover"
            style={viewStyle.themeImage}
          />
        </Card>
      );
    },
    [selectedThemeIndex, handleThemeTap, viewStyle]
  );

  // Render category items with ScrollContainer
  const categoryItems = useMemo(() => {
    return giftTypes.map((item, index) => {
      const isSelected = selectedGiftType?.giftTypeId === item.giftTypeId;
      return (
        <CategoryItem
          key={item.giftTypeId || index}
          item={item}
          isSelected={isSelected}
          onPress={() => handleGiftTypeSelect(item, index)}
        />
      );
    });
  }, [giftTypes, selectedGiftType, handleGiftTypeSelect, viewStyle]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopGifts.Confirmation.Section3'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: handleNext,
          disabled: !selectedGiftType || giftThemes.length === 0,
          loading: isSubmitting,
        },
      }}>
      <View style={viewStyle.container}>
        {/* Theme Carousel - centered card with blue border when selected */}
        {giftThemes.length > 0 && (
          <Carousel
            ref={themeCarouselRef}
            key={`theme-carousel-${selectedGiftType?.giftTypeId}`}
            data={giftThemes}
            itemHeight={getScaleSize(370)}
            itemWidth={getScaleSize(265)}
            start={0}
            renderItem={renderThemeItem}
            gap={12}
            end={0}
            activeIndex={selectedThemeIndex}
            onSnapToItem={(index) => {
              handleThemeTap(index);
            }}
            initialScrollIndex={selectedThemeIndex}
            contentContainerStyle={{
              paddingRight: getScaleSize(265) * 0.1,
            }}
          />
        )}

        {/* Category ScrollContainer - horizontal scrolling */}
        {giftTypes.length > 0 && (
          <ScrollContainer isHorizontal>{categoryItems}</ScrollContainer>
        )}
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(GiftCategoryScreen);
