import {CheckValidation} from 'src/v2/features/dashboard/components/checkValidation';
import DashboardSectionItem from '../../../components/templates/dashboardSection';
import EmptyView from './components/emptyView';
import ErrorView from './components/errorView';
import CellSkeletonView from './components/cellSkeletonView';
import {ISectionProps} from '../../../interface/section.interface';
import SectionView from './components/sectionView';
import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './style';
import useController from './useController';
import SectionContainer from '../../../components/sectionContainer';

const PartnersServices = ({isRefresh, name}: ISectionProps) => {
  const style = useStyle(styles);
  const {
    status,
    groupedServices,
    viewAll,
    onRetry,
    cardWidth,
    itemWidth,
    itemHeight,
  } = useController({
    isRefresh,
  });

  return (
    <CheckValidation>
      <DashboardSectionItem
        status={status || 'loading'}
        emptyView={<EmptyView itemHeight={204.3} />}
        errorView={<ErrorView onRetry={onRetry} />}
        loadingView={<CellSkeletonView height={204.3} />}>
        <SectionContainer
          style={style.cardDetails}
          headerStyle={style.headerStyle}
          header={{
            label: {key: name || 'Partners Services'},
            // onPress: viewAll,
          }}>
          <SectionView
            groupedServices={groupedServices}
            cardWidth={cardWidth}
            itemWidth={itemWidth}
            itemHeight={itemHeight}
          />
        </SectionContainer>
      </DashboardSectionItem>
    </CheckValidation>
  );
};

export default React.memo(PartnersServices);
