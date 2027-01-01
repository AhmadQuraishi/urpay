import React, {memo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import CardWithImage from 'src/v2/components/organisms/cardWithImage';
import Button from 'src/v2/components/atoms/button';
import type {
  GiftRequestType,
  GiftThemeType,
} from 'src/v2/features/gift/apis/types';
import useController from './controller';
import styles from './styles';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';

interface GiftRequestCardProps {
  item: GiftRequestType;
  isSent: boolean;
  onPress: (item: GiftRequestType, giftTheme: GiftThemeType) => void;
}

const GiftRequestCard: React.FC<GiftRequestCardProps> = ({
  item,
  isSent,
  onPress,
}) => {
  const viewStyle = useStyle(styles);
  const {giftTheme, displayName, giftTypeLabel, formattedTimeAgo, statusBadge} =
    useController(item, isSent);

  return (
    <CardWithImage
      onPress={() => onPress(item, giftTheme ?? ({} as any))}
      imageName={giftTheme?.coverImage || 'defaultImgOption2'}
      imageSourceType="image"
      imageHeight={getScaleSize(200)}
      title={displayName}
      subTitle={{key:item.giftType}}
      dateLabel={formattedTimeAgo}
      cardHeight={getScaleSize(288)}
      rightComponent={
        statusBadge ? (
          <Button
            type={statusBadge.type}
            appearance="button_small"
            label={{key: statusBadge.label}}
            style={viewStyle.statusButton}
          />
        ) : undefined
      }
      style={viewStyle.cardContainer}
    />
  );
};

export default memo(GiftRequestCard);
