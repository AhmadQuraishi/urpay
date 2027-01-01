import React from 'react';
import {Animated} from 'react-native';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import Icon from 'src/v2/components/atoms/media/icon';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const BANNER_WIDTH = getScreenWidth(60);
const BANNER_HEIGHT = BANNER_WIDTH * 0.33;

interface ITitleSectionProps {
  showRank: boolean;
  rank: number | null;
}

const TitleSection: React.FC<ITitleSectionProps> = ({showRank, rank}) => {
  const viewStyle = useStyle(styles);
  return (
    <View style={viewStyle.titleContainer}>
      {rank && showRank && (
        <View style={viewStyle.rankBannerWrapper}>
          <Icon
            name="topRewardDisplay"
            width={BANNER_WIDTH}
            height={BANNER_HEIGHT}
            fill={viewStyle.background_action}
            style={viewStyle.rankBannerIcon}
          />
          <View style={viewStyle.rankBannerTextOverlay}>
            <Text
              label={{key: 'Eidiya.Try.Title2'}}
              textSize="M"
              weight="bold"
              color={viewStyle.content_inverted}
            />
            <Text
              label={`#${rank}`}
              textSize="XL"
              weight="bold"
              color={viewStyle.border_secondary}
            />
          </View>
        </View>
      )}

      <Text
        label={{key: 'Eidiya.Received.Title1'}}
        textSize="M"
        weight="bold"
        color={viewStyle.content_inverted}
      />

      <Text
        label={{key: 'Eidiya.Received.Title2'}}
        textSize="XXXL"
        weight="bold"
        color={viewStyle.content_inverted}
        style={viewStyle.titleText}
      />
    </View>
  );
};

export default React.memo(TitleSection);
