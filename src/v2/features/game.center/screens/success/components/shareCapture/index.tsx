import React from 'react';
import ViewShot from 'react-native-view-shot';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import TitleSection from '../titleSection';
import CardBack from '../cardBack';

interface IShareCaptureProps {
  captureRef: React.RefObject<any>;
  rewardAmount: number;
  currentRank: number | null;
}

const ShareCapture: React.FC<IShareCaptureProps> = ({
  captureRef,
  rewardAmount,
  currentRank,
}) => {
  const viewStyle = useStyle(styles);
  return (
    <ViewShot
      ref={captureRef}
      style={viewStyle.viewShotHidden}
      options={{format: 'jpg', quality: 0.9}}>
      <View style={viewStyle.viewShotInner}>
        <TitleSection showRank={true} rank={currentRank} />
        <View style={viewStyle.cardFace}>
          <CardBack rewardAmount={rewardAmount} />
        </View>
      </View>
    </ViewShot>
  );
};

export default React.memo(ShareCapture);
