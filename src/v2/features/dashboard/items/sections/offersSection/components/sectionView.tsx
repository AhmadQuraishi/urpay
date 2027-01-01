import React, {memo} from 'react';
import {View} from 'react-native';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {Offer} from '../types';
import FastImage from 'react-native-fast-image';
import Card from 'src/v2/components/atoms/card';
import {useStyle} from 'src/Theme/useStyle';
import styles from '../style';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';

const width = getScreenWidth();
const GAP = 8;
const COLS = 2;
const H_PADDING = 32;

// compute column width dynamically
const colWidth = (width - H_PADDING * 2 - GAP * (COLS - 1)) / COLS;

interface SectionViewProps {
  data: Offer[];
  onItemPress?: (item?: Offer) => void;
  numberOfOffers?: number;
}

const SectionView: React.FC<SectionViewProps> = ({
  data,
  numberOfOffers,
  onItemPress,
}) => {
  const style = useStyle(styles);

  return (
    <View style={style.container}>
      {/* Offers grid */}
      <View style={style.firstGroup}>
        {/* Main offer card */}
        <Card
          // onPress={() => onItemPress?.(undefined)}
          style={[style.mainCard, {width: colWidth, height: colWidth}]}>
          <Text
            style={style.mainTitle}
            label={{key: 'neopDashboard.Offers.Hint'}}
            align="start"
            textSize="M"
            color={style.mainCard.color}
            numberOfLines={2}
          />

          <Button
            onPress={() => onItemPress?.(undefined)}
            label={{key:"neopDashboard.Offers.Label",  interpolationMap:{value :numberOfOffers}} }
            type="secondary_default"
            appearance='button_medium'
            iconName='arrowRight2'
            iconPosition='END'
            iconSize={14}
          />
        </Card>

        {/* Small cards */}
        <Card
          onPress={() => onItemPress?.(data[0])}
          style={[style.firstCard, {width: colWidth, height: colWidth * 0.6}]}>
          <FastImage
            source={{uri: data[0]?.logoUrl}}
            style={style.image}
            resizeMode={FastImage.resizeMode.cover}
          />

          <Text
            label={data[0]?.bodyText}
            textSize="XXS"
            weight="bold"
            style={style.text}
          />
        </Card>
      </View>

      <View style={style.secondGroup}>
        <Card
          onPress={() => onItemPress?.(data[1])}
          style={[
            style.secoundCard,
            {width: colWidth, height: colWidth * 0.6},
          ]}>
          <FastImage
            source={{uri: data[1]?.logoUrl}}
            style={style.image}
            resizeMode={FastImage.resizeMode.cover}
          />

          <Text
            label={data[1]?.bodyText}
            textSize="XXS"
            weight="bold"
            style={style.text}
          />
        </Card>

        <Card
          onPress={() => onItemPress?.(data[2])}
          style={[style.thirdCard, {width: colWidth, height: colWidth}]}>
          <FastImage
            source={{uri: data[2]?.logoUrl}}
            style={style.image}
            resizeMode={FastImage.resizeMode.cover}
          />

          <Text label={data[2]?.shortDescription} textSize="S" weight="bold" />
        </Card>
      </View>
    </View>
  );
};

export default memo(SectionView);
