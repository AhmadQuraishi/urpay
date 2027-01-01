// @flow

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

const FamilyMembers = ({isRefresh, name}: ISectionProps) => {
  const style = useStyle(styles);
  const {
    data,
    status,
    cardWidth,
    itemWidth,
    viewAll,
    onRetry,
    onIconPress,
    onItemPress,
  } = useController({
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
            label: {key: name || 'Family Members'},
            onPress: viewAll,
          }}
          tailIcon={{
            name: 'plus',
            onPress: onIconPress,
          }}>
          <SectionView
            membersList={data}
            cardWidth={cardWidth}
            itemWidth={itemWidth}
            onItemPress={onItemPress}
          />
        </SectionContainer>
      </DashboardSectionItem>
    </CheckValidation>
  );
};

export default React.memo(FamilyMembers);
