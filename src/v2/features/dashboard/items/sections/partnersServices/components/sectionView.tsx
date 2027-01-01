import React, {useMemo} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from '../style';
import {IPartnersService, IPartnersServiceGroup} from '../types';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import CarouselWithIndicator from 'src/v2/features/dashboard/components/templates/carouselWithIndicator';

interface ISectionProps {
  groupedServices: IPartnersServiceGroup[];
  itemWidth: number;
  cardWidth: number;
  itemHeight: number;
}

const SectionView: React.FC<ISectionProps> = ({
  groupedServices,
  itemWidth,
  cardWidth,
  itemHeight,
}) => {
  const viewStyle = useStyle(styles);
  const combinedStyle = useMemo(
    () => [viewStyle.carousel, {height: itemHeight}],
    [viewStyle.carousel, itemHeight]
  );

  return (
    <CarouselWithIndicator
      withPagination={groupedServices.length > 1 ? true : false}
      start={16}
      end={32}
      itemWidth={itemWidth}
      itemHeight={itemHeight}
      data={groupedServices}
      renderItem={(group, index) => {
        const items: IPartnersService[] = group['item'].items ?? [];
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
