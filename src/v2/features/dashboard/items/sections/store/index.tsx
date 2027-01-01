import React from 'react';
import {ISectionProps} from '../../../interface/section.interface';
import {CheckValidation} from 'src/v2/features/dashboard/components/checkValidation';
import DashboardSectionItem from '../../../components/templates/dashboardSection';
import EmptyView from './components/emptyView';
import ErrorView from './components/errorView';
import CellSkeletonView from './components/cellSkeletonView';
import SectionView from './components/sectionView';
import useController from './useController';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import SectionContainer from '../../../components/sectionContainer';
import HorizontalProductsCarousel from 'src/v2/features/marketplace/components/HorizontalProductsCarousel';

const StoreSection: React.FC<ISectionProps> = ({isRefresh, name}) => {
  const {status, onRetry, viewAll, itemHeight, topProductsConfiguration} =
    useController({
      isRefresh,
    });

  const style = useStyle(styles);

  return (
    <CheckValidation>
      <DashboardSectionItem
        status={status}
        emptyView={<EmptyView itemHeight={itemHeight} />}
        errorView={<ErrorView onRetry={onRetry} height={itemHeight} />}
        loadingView={<CellSkeletonView height={itemHeight} />}>
        <SectionContainer
          style={style.cardDetails}
          headerStyle={style.headerStyle}
          header={{
            label: {key: name || 'Store'},
            onPress: viewAll,
          }}>
          <HorizontalProductsCarousel
            configuration={topProductsConfiguration}
            mainWrapper={{paddingTop: 0}}
            containerStyles={{paddingTop: 0}}
            gap={32}
          />
        </SectionContainer>
      </DashboardSectionItem>
    </CheckValidation>
  );
};

export default React.memo(StoreSection);
