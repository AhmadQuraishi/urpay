import * as React from 'react';
import {useTheme} from 'src/Theme/useTheme';
import Carousel from 'src/v2/components/atoms/carousel';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

type Props = {
  data: any[];
  cellView: React.ElementType;
  cellSkeletonView?: React.ElementType;
  emptyComponent?: React.ElementType;
  errorComponent?: React.ElementType;
  withPagination?: boolean;
  itemWidth?: number;
  itemHeight?: number;
  contentContainerStyle?: any;
  start?: number;
  end?: number;
  gap?: number;
  isCenter?: boolean;
  cellViewParams?: object;
  mode?: 'parallax' | 'default';
  modeConfig?: any;
  loading?: boolean;
  withError?: boolean;
  isGrid?: boolean;
  onRetry?: () => void;
  customOnSnapToItem?: (index: number) => void;
};

const StatefulCarousel = ({
  data = [],
  cellView,
  cellSkeletonView,
  emptyComponent: EmptyComponent,
  errorComponent: ErrorComponent,
  withError = false,
  loading = false,
  itemHeight = 128,
  itemWidth,
  start,
  end,
  isCenter,
  gap,
  mode,
  modeConfig,
  isGrid,
  onRetry,
  customOnSnapToItem,
  cellViewParams = {},
}: Props) => {
  const {AppStylesV2} = useTheme();

  const isSkeleton = loading && !!cellSkeletonView;
  const isEmpty = !loading && data.length === 0 && EmptyComponent && !withError;
  const isError = withError && ErrorComponent;

  const renderItem = React.useCallback(
    (item: any) => {
      const View = isSkeleton ? cellSkeletonView! : cellView;
      return (
        <View
          {...item}
          {...cellViewParams}
          height={itemHeight}
          width={itemWidth}
        />
      );
    },
    [
      isSkeleton,
      cellSkeletonView,
      cellView,
      cellViewParams,
      itemHeight,
      itemWidth,
    ]
  );

  const carouselData = isSkeleton ? ['a', 'b', 'c'] : data;

  const handleSnapToItem = React.useCallback(
    (index: number) => {
      customOnSnapToItem?.(index);
    },
    [customOnSnapToItem]
  );

  if (isError) {
    return <ErrorComponent itemHeight={itemHeight} onRetry={onRetry} />;
  }

  if (isEmpty) {
    return <EmptyComponent itemHeight={itemHeight} />;
  }

  return (
    <Carousel
      key={`${loading ? 'loading' : 'loaded'}-${data.length}`}
      data={carouselData}
      renderItem={renderItem}
      itemWidth={itemWidth ?? getScreenWidth() - 60}
      start={start}
      end={end}
      onSnapToItem={handleSnapToItem}
      itemHeight={itemHeight}
      isCenter={isCenter}
      gap={gap ?? AppStylesV2.page_padding}
      mode={mode}
      modeConfig={modeConfig}
      isGrid={isGrid}
    />
  );
};

export default React.memo(StatefulCarousel);
