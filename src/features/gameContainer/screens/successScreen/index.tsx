import GameAppHeader from '../components/gameAppHeader';
import FastImage from 'react-native-fast-image';
import styles from './style';
import SuccessButtons from './components/successButtons';
import {useStyle} from 'src/Theme/useStyle';
import {View} from 'react-native';
import {t} from 'i18next';
import LottieView from 'src/components/LottieView';
import CaptureResult from 'src/features/walkingThirtyMinGame/screens/thirtyMinResult/CaptureResult';
import SuccessContainer from './components/successContainer';
import useController from './controller';

export enum RewardsType {
  CASH,
  VOUCHER,
}

const SuccessScreen = (props) => {
  const style = useStyle(styles);
  const rewardAmount = props.route?.params?.rewardAmount;
  const {
    config,
    imageHeight,
    width,
    shareImage,
    navToDashboard,
    setShareImage,
    shareImageAction,
    navToGameDashboard,
  } = useController();

  return (
    <>
      <LottieView name="EidConfetti" style={[style.confetti, {width: width}]} />
      <GameAppHeader
        headerText={t('Eidiya.Try.Header')}
        position="relative"
        rightIcon={{name: 'Cancel', action: navToDashboard}}
      />
      <FastImage
        resizeMode={'cover'}
        style={[style.bgImage, {height: imageHeight, width: width}]}
        source={{uri: config.howToPlay.backgrundImage}}
      />

      <View style={style.itemsContainer}>
        <SuccessContainer width={width} rewardValue={rewardAmount ?? 0} />
        <SuccessButtons
          doneAction={navToGameDashboard}
          shareAction={shareImageAction}
        />
      </View>

      {!shareImage && (
        <CaptureResult
          style={style.screenShot}
          onCaptureImage={(uri) => {
            if (!shareImage) {
              setShareImage(uri);
            }
          }}>
          <SuccessContainer
            width={width}
            rewardValue={rewardAmount ?? 0}
            isScreenShot={true}
          />
        </CaptureResult>
      )}
    </>
  );
};

export default SuccessScreen;
