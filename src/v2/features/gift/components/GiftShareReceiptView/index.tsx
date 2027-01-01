import React, {useEffect, useRef} from 'react';
import {Dimensions} from 'react-native';
import ViewShot from 'react-native-view-shot';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

export interface IGiftShareReceiptViewProps {
  senderName: string;
  onCaptureImage: (uri: string) => void;
}

const GiftShareReceiptView: React.FC<IGiftShareReceiptViewProps> = ({
  senderName,
  onCaptureImage,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const viewRef = useRef<ViewShot>(null);

  const generateRandomInteger = () => {
    const lowCeil = 10000;
    const highFloor = 100000000;
    return Math.floor(lowCeil + Math.random() * (highFloor - lowCeil));
  };

  const captureOptions = {
    fileName: `urpay-gift-${generateRandomInteger()}-share`,
    format: 'jpg' as const,
    quality: 0.9,
  };

  useEffect(() => {
    const timer = setTimeout(async () => {
      const current = viewRef.current;
      if (current && typeof current.capture === 'function') {
        try {
          const uri = await current.capture();
          onCaptureImage(uri);
        } catch (err) {
          console.error('GiftShareReceiptView capture failed:', err);
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [onCaptureImage]);

  const screenWidth = Dimensions.get('screen').width;

  return (
    <ViewShot
      ref={viewRef}
      style={viewStyle.container}
      options={captureOptions}>
      <View style={viewStyle.viewContainer}>
        {/* Card content */}
        <View style={viewStyle.cardContainer}>
          {/* Top section with logo - using Icon for urpay logo */}
          <View style={viewStyle.logoContainer}>
            <Icon
              name="RevampLogoWithText"
              height={32}
              width={115}
            />
          </View>

          <PageSpace size={110} />

          {/* Gift box with sprinkles */}
          <View style={viewStyle.giftBoxContainer}>
            <Icon
              name="RevampSprinkles"
              height={220}
              width={330}
              style={viewStyle.sprinklesIcon}
            />
            <View style={viewStyle.giftIconWrapper}>
              <Icon
                name="RevampGiftShare"
                height={130}
                width={150}
              />
            </View>
          </View>

          <PageSpace size={35} />

          {/* Title text */}
          <View style={viewStyle.titleContainer}>
            <Text
              weight="bold"
              textSize="XXL"
              color={AppStylesV2.primary}
              label={{key: 'Gifts.First.Title'}}
            />
          </View>

          <PageSpace size={16} />

          {/* Description text - centered */}
          <View style={viewStyle.descriptionContainer}>
            <Text
              weight="regular"
              textSize="M"
              align='center'
              color={AppStylesV2.content_body}
              label={{key: 'Gifts.First.Description'}}
            />
          </View>

          <PageSpace size={16} />

          {/* Sender info - showing "From: SenderName" in a row */}
          <View style={viewStyle.senderContainer}>
            <Text
              weight="regular"
              textSize="M"
              color={AppStylesV2.content_body}
              label={{key: 'neopGifts.Details.Label4'}}
            />
            <Text
              weight="medium"
              textSize="M"
              color={AppStylesV2.content_body}
              label={` : ${senderName || ''}`}
            />
          </View>
        </View>
      </View>
    </ViewShot>
  );
};

export default React.memo(GiftShareReceiptView);
