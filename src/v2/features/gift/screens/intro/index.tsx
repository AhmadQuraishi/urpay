import React, {useCallback, useRef} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Lottie from 'src/v2/components/atoms/media/lottie';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import GiftTypeBottomSheet from '../../components/giftTypeBottomSheet';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

const IntroScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {handleDismiss} = useController();

  const giftTypeSheetRef = useRef<BottomSheetRef>(null);

  const handleSendGiftPress = useCallback(() => {
    giftTypeSheetRef.current?.open();
  }, []);

  return (
    <>
      <ScreenWithScroll
        headerProps={{
          closeIndicator: 'DISMISS',
          onDismiss: handleDismiss,
        }}
        footerProps={{
          primaryButton: {
            label: {key: 'SendGift.Button'},
            iconName: 'RevampGift',
            onPress: handleSendGiftPress,
          },
        }}
      >
        <View style={viewStyle.mainContainer}>
          <Lottie name="RevampGiftIntro" style={viewStyle.lottieStyle} />
          <PageSpace />
          <View style={viewStyle.textContainer}>
            <Text
              label={{key: 'Gifts.First.Title'}}
              align="center"
              textSize="XXL"
              weight="bold"
              color={viewStyle.content_heading}
            />
            <PageSpace size={12} />
            <Text
              label={{key: 'Gifts.First.Description'}}
              align="center"
              color={viewStyle.content_paragraph}
              weight="regular"
            />
          </View>
        </View>
      </ScreenWithScroll>
      <GiftTypeBottomSheet ref={giftTypeSheetRef} />
    </>
  );
};

export default React.memo(IntroScreen);
