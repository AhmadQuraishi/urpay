import React, {useMemo} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from '../style';
import {IPopularService, IPopularServiceGroup} from '../types';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import CarouselWithIndicator from 'src/v2/features/dashboard/components/templates/carouselWithIndicator';
import { Util } from 'urpay/utils/index';

interface ISectionProps {
  groupedServices: IPopularServiceGroup[];
  itemWidth: number;
  cardWidth: number;
  itemHeight: number;
}

const SectionView: React.FC<ISectionProps> = ({
  groupedServices,
  itemWidth,
  itemHeight,
  cardWidth,
}) => {
  const viewStyle = useStyle(styles);
  const isKid = Util.Functions.isKidAccount();
  const combinedStyle = useMemo(
    () => [viewStyle.carousel, {height: itemHeight}],
    [viewStyle.carousel, itemHeight]
  );
  // DashboardCell (grid cell) stacks two rows with a hardcoded 9px gap between them.
  const gridItemHeight = itemHeight * 2 + 9;

  return (
    <CarouselWithIndicator
      withPagination={groupedServices.length > 2}
      isGrid
      start={16}
      end={32}
      itemWidth={itemWidth}
      itemHeight={gridItemHeight}
      data={groupedServices ?? []}
      renderItem={(group) => {
        const items: IPopularService[] = group['item'].items ?? [];
        return (
          <View style={combinedStyle}>
            {items.map((item, index) => {
              const isEmpty = item.key?.startsWith('empty');
              return (
                <VerticalCellView
                  title={isEmpty ? undefined : item.label}
                  iconName={isEmpty ? undefined : item.iconName}
                  fill={isEmpty ? undefined : item.iconFill}
                  onPress={isEmpty ? undefined : item.action}
                  backgroundColor={isEmpty ? 'transparent' : item.iconBg}
                  imageName={isEmpty ? undefined : item?.sourceUrl}
                  containerStyle={{width: cardWidth}}
                  size="medium"
                  textSize="XS"
                  withBgColor={!isKid}
                />
              );
            })}
          </View>
        );
      }}
    />
  );
};

export default React.memo(SectionView);
