import React, {useEffect} from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {useStyle} from 'src/Theme/useStyle';
import LottieView from 'src/components/LottieView';
import useController from './controller';
import styles from './styles';
import TitleSection from './components/titleSection';
import FlipCard from './components/flipCard';
import ActionButtons from './components/actionButtons';
import ShareCapture from './components/shareCapture';
import {useFlipAnimation} from './hook/useFlipAnimation';
import Button from 'src/v2/components/atoms/button';
import Header from 'src/v2/components/atoms/header';

const CAPTURE_DELAY_MS = 500;

const SuccessScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    coverUrl,
    rewardAmount,
    currentRank,
    setShareImage,
    captureRef,
    navToDashboard,
    shareImageAction,
  } = useController();



  const {
    isFlipped,
    handleFlip,
    entranceAnim,
    entranceScale,
    frontRotate,
    backRotate,
    frontOpacity,
    backOpacity,
  } = useFlipAnimation();

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const uri = await captureRef.current?.capture?.();
        if (uri) setShareImage(uri);
      } catch (e) {
        console.warn('Success screen capture failed:', e);
      }
    }, CAPTURE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [setShareImage]);

  return (
    <>
      {isFlipped && (
        // @ts-expect-error LottieView is a JS component without TS declarations
        <LottieView name="EidConfetti" style={viewStyle.confettiLottie} />
      )}
      <ScreenWithScroll
        backgroundProps={{
          gradientProps: {
            colors: [viewStyle.primary_500, viewStyle.primary_300, viewStyle.primary_100],
          },
        }}
        headerProps={{
          leftComponent: (
            <Header
              headerStyle="SCREEN"
              label="Score & Rewards"
              color={viewStyle.content_inverted}
            />
          ),
          closeIndicator: 'CUSTOM',
          rightComponent: (
            <Button
                      type="icon_action"
                      appearance="button_small"
                      iconName="RevampGameInfo"
                      iconFill={viewStyle.content_tertiary}
                      onPress={() => {}}
                    />
                  ),
        }}>
        <View style={viewStyle.contentContainer}>
          <TitleSection
            showRank={isFlipped}
            rank={currentRank}
          />

          <FlipCard
            coverUrl={coverUrl}
            rewardAmount={rewardAmount}
            isFlipped={isFlipped}
            onFlip={handleFlip}
            entranceScale={entranceScale}
            entranceOpacity={entranceAnim}
            frontRotate={frontRotate}
            backRotate={backRotate}
            frontOpacity={frontOpacity}
            backOpacity={backOpacity}
          />
        </View>
      </ScreenWithScroll>

      <ActionButtons
        onShare={shareImageAction}
        onDone={navToDashboard}
      />

      <ShareCapture
        captureRef={captureRef}
        rewardAmount={rewardAmount}
        currentRank={currentRank}
      />
    </>
  );
};

export default React.memo(SuccessScreen);
