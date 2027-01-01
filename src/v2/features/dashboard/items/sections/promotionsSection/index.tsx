import DashboardItemView from 'src/features/dashboard/components/templates/dashboardItem';
import {ICarouselProps} from 'src/features/dashboard/interface/carouselProps.interface';
import cellView from './components/cellView';
import cellSkeletonView from './components/cellSkeletonView';
import emptyView from './components/emptyView';
import useController from './useController';
import StatefulCarousel from '../../../components/templates/statefulCarousel';
import React from 'react';
import errorView from './components/errorView';

const PromotionsSection = (props: ICarouselProps) => {
  const {
    loading,
    data,
    itemHeight,
    itemWidth,
    withError,
    onBannerView,
    onRetry,
    onItemPress,
  } = useController(props);

  return (
    <DashboardItemView>
      <StatefulCarousel
        customOnSnapToItem={onBannerView}
        loading={loading}
        itemHeight={itemHeight}
        itemWidth={itemWidth}
        data={data}
        gap={16}
        isCenter={true}
        cellView={cellView}
        cellSkeletonView={cellSkeletonView}
        cellViewParams={{onItemPress}}
        emptyComponent={emptyView}
        errorComponent={errorView}
        withError={withError}
        onRetry={onRetry}
      />
    </DashboardItemView>
  );
};

export default React.memo(PromotionsSection);
