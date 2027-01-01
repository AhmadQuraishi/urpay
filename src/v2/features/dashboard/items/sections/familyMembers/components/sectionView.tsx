import React, {useMemo} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from '../style';
import {IFamilyMember} from '../types';
import {sliceArray} from 'src/v2/features/dashboard/utils/util';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import CarouselWithIndicator from 'src/v2/features/dashboard/components/templates/carouselWithIndicator';

interface ISectionProps {
  membersList: IFamilyMember[];
  onItemPress:
    | ((item?: IFamilyMember | undefined, index?: number) => void)
    | undefined;
  itemWidth: number;
  cardWidth: number;
}

const SectionView: React.FC<ISectionProps> = ({
  membersList,
  itemWidth,
  cardWidth,
  onItemPress,
}) => {
  const viewStyle = useStyle(styles);
  
  // Slice members into chunks of 3
  let updatedMembersListList = sliceArray<IFamilyMember>(membersList, 3); // IFamilyMember[][]
 
  const combinedStyle = useMemo(() => {
    return [viewStyle.memberCard, {width: cardWidth}];
  }, [viewStyle.memberCard, cardWidth]);

  return (
    <CarouselWithIndicator<IFamilyMember[]>
      withPagination={updatedMembersListList.length > 1 ? true : false}
      start={16}
      end={32}
      itemWidth={itemWidth}
      data={updatedMembersListList}
      renderItem={(members, index) => {
        const items: IFamilyMember[] = members['item'] ?? [];
        const missingItems = 3 - items.length;

        return (
          <View style={viewStyle.carousel} pointerEvents="box-none">
            {items.map((item: IFamilyMember) => (
              <View style={combinedStyle}>
                <VerticalCellView
                  subtitle={item.nameEn.firstName}
                  text={item.nameEn.firstName}
                  iconName={item.profilePicture || undefined}
                  onPress={() => onItemPress?.(item)}
                  amount={item.wallets[0]?.availableBalance}
                  size="medium"
                />
              </View>
            ))}
            {Array.from({length: missingItems}).map((_, idx) => (
              <View key={`placeholder-${idx}`} style={combinedStyle} />
            ))}
          </View>
        );
      }}
    />
  );
};

export default React.memo(SectionView);
