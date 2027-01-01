//@flow
import getTestId from 'src/util/getTestId';
import {View, StyleSheet, BackHandler} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useCallback, useMemo, useState, useRef, useEffect} from 'react';
import Video, {VideoRef} from 'react-native-video';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import TextV2 from 'src/components/TextV2';
import IconsV2 from 'src/components/IconsV2';
import {AppStylesV2} from 'src/AppV2.style';
// import {SliderModalV2} from 'src/components/sliderModalV2';

import {logEvent} from '../utils';
import Constant from '../constant';
import CountdownCircleTimer from './CountdownCircleTimer';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {Util} from 'urpay/utils/index';

// Constants for video configuration and UI
const DEFAULT_VIDEO_CONFIG = {
  autoplay: true,
  duration: 10,
  muted: true,
  preloading: true,
  skipAfter: 5,
};

const UI_CONSTANTS = {
  SKIP_BUTTON_SIZE: 34,
  CONTROL_BUTTON_SIZE: 24,
  SKIP_BUTTON_RADIUS: 20,
  SKIP_BUTTON_PADDING: 5,
  PROGRESS_BAR_HEIGHT: 3,
  TIME_DISPLAY_WIDTH: 80,
  CONTROL_BAR_PADDING: 12,
  BOTTOM_CONTROL_PADDING: 12,
  IMPRESSION_DELAY: 1000,
  TIME_PERCENTAGES: {
    FIRST_QUARTILE: 25,
    MIDDLE_QUARTILE: 50,
    THIRD_QUARTILE: 75,
  },
};

type VideoConfig = {
  autoplay?: boolean,
  duration?: number,
  muted?: boolean,
  preloading?: boolean,
  skipAfter?: number,
};

type TrackingEvents = {
  view: boolean,
  impression: boolean,
  firstQuartile: boolean,
  middleQuartile: boolean,
  thirdQuartile: boolean,
  completed: boolean,
};

type Props = {
  adDetails: any,
  logViewEvent?: (adDetails: any) => Promise<void>,
  visible: boolean,
  onClose: () => void,
};

// Utility: Calculate video progress percentage
const calculateProgressPercent = (
  currentTime: number,
  duration: number
): number => {
  return duration > 0 ? (currentTime / duration) * 100 : 0;
};

// Utility: Format time display (MM:SS)
const formatTime = (seconds: number): string => {
  if (!seconds || isNaN(seconds)) {
    return '0:00';
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

// Utility: Get icon name based on state
const getPlayPauseIcon = (isPaused: boolean): string =>
  isPaused ? 'videoPlayer' : 'pause';

const getMuteIcon = (isMuted: boolean): string => (isMuted ? 'mute' : 'volume');

// Utility: Initialize tracking events object
const initializeTrackedEvents = (): TrackingEvents => ({
  view: false,
  impression: false,
  firstQuartile: false,
  middleQuartile: false,
  thirdQuartile: false,
  completed: false,
});

function VideoPosterAdView(props: Props) {
  const {adDetails, visible, onClose} = props;
  const modalRef = useRef(null);

  // Video configuration merged with defaults
  const videoConfig: VideoConfig = useMemo(() => {
    const adVideoConfig = adDetails?.video || {};
    return {
      ...DEFAULT_VIDEO_CONFIG,
      ...adVideoConfig,
    };
  }, [adDetails]);

  const videoRef = useRef<VideoRef>(null);

  // UI State
  const [isPaused, setIsPaused] = useState(!videoConfig.autoplay);
  const [isMuted, setIsMuted] = useState(videoConfig.muted);
  const [isSkippable, setIsSkippable] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  // Refs to track which events have been fired (prevent duplicates)
  const trackedEventsRef = useRef<TrackingEvents>(initializeTrackedEvents());
  // Video URLs from ad details
  const videoUrl = useMemo(() => adDetails?.cta, [adDetails]);
  const posterUrl = useMemo(() => adDetails?.img_url, [adDetails]);

  // Reset state when modal opens
  useEffect(() => {
    if (visible) {
      setIsPaused(!videoConfig.autoplay);
      setIsMuted(videoConfig.muted);
      setIsSkippable(false);
      setCurrentTime(0);
      setVideoDuration(0);

      trackedEventsRef.current = initializeTrackedEvents();

      // Track video_ad_view when modal opens
      logEvent(Constant.CTA_EVENTS.VIDEO_AD_VIEW, adDetails);
      trackedEventsRef.current.view = true;

      // Track video_ad_impression after delay
      const impressionTimer = setTimeout(() => {
        if (!trackedEventsRef.current.impression) {
          logEvent(Constant.CTA_EVENTS.VIDEO_AD_IMPRESSION, adDetails);
          trackedEventsRef.current.impression = true;
        }
      }, UI_CONSTANTS.IMPRESSION_DELAY);

      return () => clearTimeout(impressionTimer);
    }
  }, [visible]);
  // Imperative close: triggers the modal's closing animation exactly once.
  // Guarded so repeated back presses cannot re-enter the animation.
  const isClosingRef = useRef(false);
  const requestCloseModal = useCallback(() => {
    if (isClosingRef.current) {
      return;
    }
    isClosingRef.current = true;
    modalRef?.current?.close();
  }, []);

  useEffect(() => {
    const handleBackPress = () => {
      if (!visible) {
        return false; // Modal not shown — let navigation handle back normally
      }
      requestCloseModal();
      return true; // Consume the event so native stack does not also dismiss
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress
    );

    return () => subscription.remove();
  }, [visible, requestCloseModal]);

  // onClose callback from the modal: state cleanup only. Must NOT call
  // modalRef.close() here or it re-enters handleAnimateClose recursively.
  const onCloseModal = useCallback(() => {
    isClosingRef.current = false;
    setIsPaused(true); // Stop the react-native-video stream
    setIsSkippable(false);
    setCurrentTime(0);
    onClose?.();
  }, [onClose]);

  const onVideoLoad = useCallback((data) => {
    setVideoDuration(data.duration);
  }, []);

  const onVideoError = useCallback(
    (error) => {
      console.error('Video playback error:', error);

      setIsPaused(true);
      onClose?.();
    },
    [onClose]
  );

  // Open/Close modal when visibility changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (visible) {
        if (modalRef?.current?.open) {
          modalRef.current.open('default');
        } else {
          console.warn('Modal ref or open method not available');
        }
      } else {
        if (modalRef?.current?.close) {
          modalRef.current.close();
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [visible]);

  const onProgress = useCallback(
    (data) => {
      setCurrentTime(data.currentTime);

      // Enable skip button when skipAfter time is reached
      if (data.currentTime >= videoConfig.skipAfter && !isSkippable) {
        setIsSkippable(true);
      }

      // Track quartile events based on video progress
      if (videoDuration > 0) {
        const progressPercent = calculateProgressPercent(
          data.currentTime,
          videoDuration
        );

        // First quartile (25%)
        if (
          progressPercent >= UI_CONSTANTS.TIME_PERCENTAGES.FIRST_QUARTILE &&
          !trackedEventsRef.current.firstQuartile
        ) {
          logEvent(Constant.CTA_EVENTS.VIDEO_AD_FIRST_QUARTILE, adDetails);
          trackedEventsRef.current.firstQuartile = true;
        }

        // Middle quartile (50%)
        if (
          progressPercent >= UI_CONSTANTS.TIME_PERCENTAGES.MIDDLE_QUARTILE &&
          !trackedEventsRef.current.middleQuartile
        ) {
          logEvent(Constant.CTA_EVENTS.VIDEO_AD_MIDDLE_QUARTILE, adDetails);
          trackedEventsRef.current.middleQuartile = true;
        }

        // Third quartile (75%)
        if (
          progressPercent >= UI_CONSTANTS.TIME_PERCENTAGES.THIRD_QUARTILE &&
          !trackedEventsRef.current.thirdQuartile
        ) {
          logEvent(Constant.CTA_EVENTS.VIDEO_AD_THIRD_QUARTILE, adDetails);
          trackedEventsRef.current.thirdQuartile = true;
        }
      }
    },
    [videoDuration, adDetails, isSkippable, videoConfig.skipAfter]
  );

  const onVideoEnd = useCallback(() => {
    // Track video_ad_completed when video finishes
    if (!trackedEventsRef.current.completed) {
      logEvent(Constant.CTA_EVENTS.VIDEO_AD_COMPLETED, adDetails);
      trackedEventsRef.current.completed = true;
    }
    setIsPaused(true);
    onClose?.();
  }, [adDetails, onClose]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  if (!videoUrl) {
    return null;
  }

  const progressPercent = calculateProgressPercent(currentTime, videoDuration);
  const skipButtonStyle = [
    styles.skipButton,
    {backgroundColor: AppStylesV2.blur_color_1},
  ];
  return (
    <SliderModalV2
      ref={modalRef}
      onClose={onCloseModal}
      withHeader={false}
      closeClickOutSide={false}
      panGestureEnabled={false}
      backgroundColor={AppStylesV2.dark}
      alwaysRendered={true}
      withPaddingBottom={false}
      withTopPadding={false}
      style={{backgroundColor: AppStylesV2.dark}}
      overlayStyle={{backgroundColor: AppStylesV2.dark}}
      snapPoint={Util.Functions.GetDeviceDimensions().height}
      maxSnapPoint={Util.Functions.GetDeviceDimensions().height}
      minSnapPoint={Util.Functions.GetDeviceDimensions().height}>
      <View style={styles.videoContainer}>
        {videoUrl ? (
          <>
            {/* Top Control Bar with Skip Button */}
            <View style={[styles.controlContainer]}>
              {isSkippable ? (
                <TouchableOpacity
                  {...getTestId('VideoPosterAdView.skipButton')}
                  onPress={requestCloseModal}
                  activeOpacity={0.8}
                  style={skipButtonStyle}>
                  <IconsV2
                    name="CrossV3"
                    width={20}
                    height={20}
                    fill={AppStylesV2.light}
                  />
                </TouchableOpacity>
              ) : (
                <CountdownCircleTimer
                  currentTime={currentTime}
                  skipAfter={videoConfig.skipAfter}
                  size={UI_CONSTANTS.SKIP_BUTTON_SIZE}
                />
              )}
            </View>

            {/* Video Player */}
            <Video
              {...getTestId('VideoPosterAdView.video')}
              ref={videoRef}
              source={{uri: videoUrl}}
              style={styles.video}
              resizeMode="contain"
              paused={isPaused}
              muted={isMuted}
              repeat={false}
              onLoad={onVideoLoad}
              onError={onVideoError}
              onProgress={onProgress}
              onEnd={onVideoEnd}
              controls={false}
            />
          </>
        ) : null}
      </View>

      {/* Bottom Control Bar */}
      <View style={styles.bottomControlBarWrapper}>
        {/* Progress Bar */}
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, {width: `${progressPercent}%`}]} />
        </View>

        {/* Controls */}
        <View style={styles.bottomControlBar}>
          {/* Play/Pause Button */}
          <TouchableOpacity
            {...getTestId('VideoPosterAdView.playPauseButton')}
            onPress={togglePause}
            activeOpacity={0.8}>
            <IconsV2
              key={getPlayPauseIcon(isPaused)}
              name={getPlayPauseIcon(isPaused)}
              size={UI_CONSTANTS.CONTROL_BUTTON_SIZE}
              fill={AppStylesV2.light}
            />
          </TouchableOpacity>

          {/* Time Display */}
          <TextV2
            size={14}
            weight="medium"
            color={AppStylesV2.light}
            style={styles.timeDisplay}
            accessibilityLabel={`${formatTime(currentTime)} of ${formatTime(videoDuration)}`}>
            {formatTime(currentTime)} / {formatTime(videoDuration)}
          </TextV2>

          {/* Mute Button */}
          <TouchableOpacity
            {...getTestId('VideoPosterAdView.muteIconButton')}
            onPress={toggleMute}
            activeOpacity={0.8}>
            <IconsV2
              name={getMuteIcon(isMuted)}
              size={UI_CONSTANTS.CONTROL_BUTTON_SIZE}
              fill={AppStylesV2.light}
            />
          </TouchableOpacity>
        </View>
      </View>
    </SliderModalV2>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: AppStylesV2.dark,
  },

  videoContainer: {
    // flex: 1,
    height: Util.Functions.GetDeviceDimensions().height / 1.2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppStylesV2.dark,
    position: 'relative',
  },

  video: {
    width: '100%',
    height: '100%',
  },

  controlContainer: {
    position: 'absolute',
    top: AppStylesV2.page_padding,
    right: 0,
    left: 0,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    zIndex: 1,
    padding: AppStylesV2.page_padding,
  },

  skipButton: {
    borderRadius: UI_CONSTANTS.SKIP_BUTTON_RADIUS,
    padding: UI_CONSTANTS.SKIP_BUTTON_PADDING,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  progressBarContainer: {
    width: '100%',
    height: UI_CONSTANTS.PROGRESS_BAR_HEIGHT,
    backgroundColor: AppStylesV2.background_light_30,
    overflow: 'hidden',
  },

  progressBar: {
    height: '100%',
    backgroundColor: AppStylesV2.background_action,
  },

  bottomControlBarWrapper: {
    backgroundColor: AppStylesV2.background_dark_50,
  },

  bottomControlBar: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: AppStylesV2.background_dark_50,
    paddingHorizontal: UI_CONSTANTS.CONTROL_BAR_PADDING,
    paddingTop: AppStylesV2.page_padding,
    paddingBottom: UI_CONSTANTS.BOTTOM_CONTROL_PADDING,
  },

  timeDisplay: {
    marginHorizontal: UI_CONSTANTS.CONTROL_BAR_PADDING,
    minWidth: UI_CONSTANTS.TIME_DISPLAY_WIDTH,
  },
});

export default React.memo(VideoPosterAdView);
