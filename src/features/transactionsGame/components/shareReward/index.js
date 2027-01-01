//@flow
import * as React from 'react';
import {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import ViewShot from 'react-native-view-shot';

import {PageSpace} from 'src/components';
import Icon from 'src/components/IconsV2';
import Images from 'src/components/images';
import Text from 'src/components/TextV2';
import {StrokeText} from 'src/features/eidAlFitrGame2025/components/StrokeText';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';

import styles from './styles';

type Props = {
  title: string,
  description: string,
  icon: string,
  reward: string,
  onDone: () => void,
};

const captureOptions = {
  fileName: `urpay-reward-${Date.now()}`,
  format: 'jpg',
  quality: 0.9,
};

export const ShareReward = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const viewRef = React.useRef<ViewShot | null>(null);

  const {title, description, reward, icon} = props;

  useEffect(() => {
    setTimeout(async () => {
      if (viewRef.current) {
        try {
          const uri = await viewRef.current.capture();
          Util.Functions.ShareImage('AccountDetails.PDF.Title', uri, 'urpay');
        } catch (err) {
          console.error('ShareRewardImageError', err);
        } finally {
          props.onDone();
        }
      }
    }, 500);
  }, []);

  return (
    <ViewShot
      ref={viewRef}
      options={captureOptions}
      style={style.viewShot}>
      <View style={style.banner}>
        <View style={StyleSheet.absoluteFill}>
          <Icon name={'ShareRewardBG'} width={'100%'} height={'100%'} />
        </View>
        <PageSpace size={32} />
        <Text color={AppStylesV2.content_inverted} size={15}>
          {title}
        </Text>
        <Text color={AppStylesV2.content_inverted} size={30} weight={'bold'}>
          {description}
        </Text>
        <PageSpace size={32} />
        <View style={style.boxContainer}>
          <View style={style.glow} />
          <Images name={icon} width={136} height={160} resizeMode={'contain'} />
          <View style={style.percentage}>
            <StrokeText
              withShadow={false}
              style={style.reward}
              colorStroke="black"
              strokeWidth={2}
              width={60}
              height={30}
              textAnchor="middle">
              {reward}
            </StrokeText>
          </View>
        </View>
      </View>
    </ViewShot>
  );
};
