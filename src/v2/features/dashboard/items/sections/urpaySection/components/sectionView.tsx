import React, {memo} from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from '../style';
import {UrpayCard} from '../types';
import BankCard from 'src/v2/components/molecules/bankCard';
import {CardUtils} from 'src/v2/features/cards/util';
import {CARD_STATUS} from 'src/v2/features/cards/util/constants';

interface SectionViewProps {
  data: UrpayCard[];
  onItemPress?: (item?: UrpayCard, index?: number) => void;
  cardHeight: number;
  cardWidth: number;
}

const SectionView: React.FC<SectionViewProps> = ({
  data,
  onItemPress,
  cardHeight,
  cardWidth,
}) => {
  const viewStyle = useStyle(styles);

  const overlapOffset = 42;
  const shrinkingSize = 32;
  const containerHeight = cardHeight + overlapOffset * (data.length - 1);

  return (
    <View
      style={[
        viewStyle.container,
        {
          width: cardWidth,
          height: containerHeight,
        },
      ]}>
      {data.map((item, index) => {
        const actualCardWidth =
          cardWidth - shrinkingSize * (data.length - index - 1);
        const actualCardHeight = actualCardWidth * (cardHeight / cardWidth); // Maintain aspect ratio based on original cardHeight and cardWidth

        return (
          <View
            key={index}
            style={[
              viewStyle.card,
              {
                top: index * overlapOffset,
              },
            ]}>
            <BankCard
              withShadow={true}
              forceLTRContent={true}
              height={actualCardHeight}
              width={actualCardWidth}
              onPress={() => onItemPress?.(item, index)}
              cardNumber={item.cardDetails.MaskedPan}
              cardHolderName={item.cardDetails.fullName}
              cardBGImg={CardUtils.Functions.CardBackground(
                item.cardProduct.productCode,
                item.cardDetails?.cardStatus,
                item.cardDetails?.cardDesign!
              )}
              isLocked={
                item.cardDetails.cardStatus === CARD_STATUS.TEMPORARY_BLOCK
              }
            />
          </View>
        );
      })}
    </View>
  );
};

export default memo(SectionView);
