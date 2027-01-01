import React from 'react';
import {ISectionProps} from '../../../interface/section.interface';
import {CheckValidation} from 'src/v2/features/dashboard/components/checkValidation';
import DashboardSectionItem from '../../../components/templates/dashboardSection';
import EmptyView from './components/emptyView';
import ErrorView from './components/errorView';
import CellSkeletonView from './components/cellSkeletonView';
import SectionView from './components/sectionView';
import useController from './useController';
import SectionContainer from '../../../components/sectionContainer';

const OffersSection = ({isRefresh, name}: ISectionProps) => {
  const {status, onItemPress, onRetry, viewAll, data, numberOfOffers} =
    useController({
      isRefresh,
    });
  return (
    <CheckValidation>
      <DashboardSectionItem
        status={status}
        emptyView={<EmptyView itemHeight={200} />}
        errorView={<ErrorView onRetry={onRetry} />}
        loadingView={<CellSkeletonView height={300} />}>
        <SectionContainer
          style={{marginHorizontal: 16}}
          header={{
            label: {key: name || 'Offers'},
            onPress: viewAll,
          }}>
          <SectionView
            data={data}
            onItemPress={onItemPress}
            numberOfOffers={numberOfOffers}
          />
        </SectionContainer>
      </DashboardSectionItem>
    </CheckValidation>
  );
};

export default React.memo(OffersSection);
