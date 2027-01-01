import React from 'react';
import {View} from 'react-native';
import {ISectionProps} from '../../../interface/section.interface';
import {CheckValidation} from 'src/v2/features/dashboard/components/checkValidation';
import DashboardSectionItem from '../../../components/templates/dashboardSection';
import SectionContainer from '../../../components/sectionContainer';
import EmptyView from './components/emptyView';
import ErrorView from './components/errorView';
import CellSkeletonView from './components/cellSkeletonView';
import SectionView from './components/sectionView';
import useController from './useController';

const UrpaySection = ({isRefresh, name}: ISectionProps) => {
  const {
    status,
    onItemPress,
    onRetry,
    viewAll,
    addNewCard,
    data,
    cardHeight,
    cardWidth,
  } = useController({
    isRefresh,
  });
  return (
    <CheckValidation>
      <DashboardSectionItem
        status={status}
        emptyView={
          <EmptyView
            onPress={addNewCard}
            headerLabel={{key: name || 'Urpay Cards'}}
          />
        }
        errorView={<ErrorView onRetry={onRetry} />}
        loadingView={
          <View style={{marginHorizontal: 16}}>
            <CellSkeletonView height={cardHeight} />
          </View>
        }>
        <SectionContainer
          style={{marginHorizontal: 16}}
          header={{
            label: {key: name || 'Urpay Cards'},
            onPress: viewAll,
          }}
          tailIcon={{
            name: 'plus',
            onPress: addNewCard,
          }}>
          <SectionView
            data={data}
            onItemPress={onItemPress}
            cardHeight={cardHeight}
            cardWidth={cardWidth}
          />
        </SectionContainer>
      </DashboardSectionItem>
    </CheckValidation>
  );
};

export default React.memo(UrpaySection);
