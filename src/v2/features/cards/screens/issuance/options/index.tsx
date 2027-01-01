import React, { useCallback, useMemo } from 'react';
import View from 'src/v2/components/atoms/view';
import Carousel from 'src/v2/components/atoms/carousel';
import Screen from 'src/v2/components/templates/screens/screen';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import style from './styles';
import useController from './controller';
import Image from 'src/v2/components/atoms/media/image';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Indicator from 'src/v2/components/atoms/indicator';
import { CARD_GAP } from './constants';
import { WaitingView } from 'src/v2/features/cards/screens/issuance/options/components/WaitingView.tsx';

interface ICardIssuanceOptionsProps {}

const HEADER_PROPS = {
  headerLabel: { key: 'neoCards.ExploreMada.Section1' },
  closeIndicator: 'POP' as const,
};

const CardIssuanceOptions: React.FC<ICardIssuanceOptionsProps> = ({}) => {
  const {
    ITEM_WIDTH,
    ITEM_HEIGHT,
    SIDE_SPACING,
    data,
    currentCard,
    onRequestCard,
    onViewBenefits,
    onSnapToItem,
    selectedIndex,
    loading,
    chipsList,
    selectedType,
    selectedTypeIndex,
    onSelectType,
  } = useController();

  const viewStyles = useStyle(style);
  const { AppStylesV2 } = useTheme();

  const filterProps = useMemo(
    () =>
      !loading && chipsList.length > 1
        ? {
            chipsList,
            initialIndex: selectedTypeIndex,
            onPress: onSelectType,
            bounces: false,
          }
        : undefined,
    [loading, chipsList, selectedTypeIndex, onSelectType]
  );

  const footerProps = useMemo(
    () => ({
      horizontal: true,
      primaryButton: {
        label: { key: 'Select.Button' },
        onPress: onRequestCard,
        disabled: loading || !!currentCard?.isLimitExceeded?.waitingExpiryDate,
      },
      secondaryButton: {
        label: { key: 'ViewBenefits.Button' },
        onPress: onViewBenefits,
        disabled: loading,
      },
    }),
    [onRequestCard, onViewBenefits, loading]
  );

  const skeletonCardStyle = useMemo(
    () => [viewStyles.skeletonCard, { width: ITEM_WIDTH, height: ITEM_HEIGHT }],
    [viewStyles.skeletonCard, ITEM_WIDTH, ITEM_HEIGHT]
  );

  const skeletonTextStyle = useMemo(
    () => [viewStyles.textContainer, viewStyles.skeletonTitleContainer],
    [viewStyles.textContainer, viewStyles.skeletonTitleContainer]
  );

  const renderItem = useCallback(
    ({ item }: { item: any; index: number }) => (
      <WaitingView
        waitingExpiryDate={item.isLimitExceeded?.waitingExpiryDate}
        width={ITEM_WIDTH}
        height={ITEM_HEIGHT}
      >
        <Image
          name={item.images.issuanceFGUrl}
          width={ITEM_WIDTH}
          height={ITEM_HEIGHT}
          resizeMode="contain"
          style={{ borderRadius: 16 }}
        />
      </WaitingView>
    ),
    [ITEM_WIDTH, ITEM_HEIGHT]
  );

  return (
    <Screen
      contentStyle={viewStyles.content}
      headerProps={HEADER_PROPS}
      footerProps={footerProps}
      filterProps={filterProps}
    >
      <View style={viewStyles.carouselContainer}>
        {loading ? (
          <View style={viewStyles.skeletonContainer}>
            <View skeleton={true} style={skeletonCardStyle} />
          </View>
        ) : (
          <>
            <Carousel
              key={selectedType}
              data={data}
              itemWidth={ITEM_WIDTH + CARD_GAP}
              itemHeight={ITEM_HEIGHT}
              onSnapToItem={onSnapToItem}
              renderItem={renderItem}
              divider={CARD_GAP}
              start={SIDE_SPACING}
              end={SIDE_SPACING}
            />
            {data.length > 1 && (
              <Indicator
                activeIndex={selectedIndex}
                length={data.length}
                indicatorColor={AppStylesV2.content_heading}
                indicatorItemColor={AppStylesV2.primary}
                containerStyle={viewStyles.indicatorContainer}
              />
            )}
          </>
        )}
      </View>

      {loading ? (
        <View style={skeletonTextStyle}>
          <View skeleton={true} style={viewStyles.skeletonTitle} />
          <View skeleton={true} style={viewStyles.skeletonSubtitle} />
        </View>
      ) : currentCard ? (
        <View style={viewStyles.textContainer}>
          <Title label={{ key: currentCard.title }} align="center" />
          <SubTitle label={{ key: currentCard.message }} align="center" />
        </View>
      ) : null}
    </Screen>
  );
};

export default React.memo(CardIssuanceOptions);
