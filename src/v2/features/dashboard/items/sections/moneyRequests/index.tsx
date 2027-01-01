// @flow

import {CheckValidation} from 'src/v2/features/dashboard/components/checkValidation';
import DashboardSectionItem from '../../../components/templates/dashboardSection';
import {ISectionProps} from '../../../interface/section.interface';
import SectionView from './components/sectionView';
import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import EmptyView from './components/emptyView';
import ErrorView from './components/errorView';
import SectionContainer from '../../../components/sectionContainer';
import CellSkeletonView from './components/cellSkeletonView';
import styles from './style';
import useController from './useController';

const MoneyRequests = ({isRefresh, name}: ISectionProps) => {
  const style = useStyle(styles);
  const {status, viewAll, onRetry, data, onItemPress} = useController({
    isRefresh,
  });
  return (
    <CheckValidation>
      <DashboardSectionItem
        status={status}
        emptyView={<EmptyView itemHeight={173} />}
        errorView={<ErrorView onRetry={onRetry} />}
        loadingView={<CellSkeletonView height={173} />}>
        <SectionContainer
          style={style.cardDetails}
          headerStyle={style.headerStyle}
          header={{
            label: {key: name || 'Money Requests'},
            onPress: viewAll,
          }}>
          <SectionView data={data[0]} onItemPress={onItemPress} />
        </SectionContainer>
      </DashboardSectionItem>
    </CheckValidation>
  );
};

export default React.memo(MoneyRequests);
