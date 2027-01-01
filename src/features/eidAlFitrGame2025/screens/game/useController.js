import React, { useCallback, useEffect, useMemo } from 'react';
import { GAME_STATE, GAME_WEBVIEW_POST_ACTIONS } from '../../constants';
import { useNavigation } from '@react-navigation/core';
import remoteConfig from 'urpay/utils/remoteConfig';
import GameContext from '../../context/GameContext';
import { PrivateRoutes } from 'src/routes/RoutesList';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import { useSelector } from 'react-redux';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import Sound from 'react-native-sound';
export const useController = () => {
  const navigation = useNavigation();
  const closeModalRef = React.useRef();
  const webViewRef = React.useRef();
  const config = React.useRef(remoteConfig.getEidFiter2025Config()).current;
  const gameUrl = React.useRef(config.gameUrl).current;
  const soundsPlayer = React.useRef({});
  const state = React.useRef(GAME_STATE.UNKNOWN);
  const userConsumerId = useSelector(getUserConsumerId);
  useEffect(() => {
    const loadSounds = async () => {
      try {
        Object.keys(config.sounds).forEach((soundName) => {
          try {
            var sound = new Sound(
              `${soundName}.mp3`,
              Sound.MAIN_BUNDLE,
              (error) => {
                if (error) {
                  alert(error.message);
                }
              }
            );
            soundsPlayer.current[soundName] = sound;
          } catch (error) {}
        });
      } catch (error) {}
    };
    loadSounds();
  }, []);

  const source = useMemo(() => {
    return gameUrl ? { uri: gameUrl } : require('../../assets/game.html');
  }, [config, gameUrl]);

  const handleMessage = React.useCallback(
    (event) => {
      var url = new URL(event.nativeEvent.data);
      if (url.protocol !== 'urpay:' || state === GAME_STATE.END) {
        return;
      }

      const action = url.hostname;
      switch (action) {
        case GAME_WEBVIEW_POST_ACTIONS.GAME_START:
          onStart();
          break;
        case GAME_WEBVIEW_POST_ACTIONS.GAME_END:
          onEnd();
          break;
        case GAME_WEBVIEW_POST_ACTIONS.GAME_CLOSE:
          onClosePress();
          break;
        case GAME_WEBVIEW_POST_ACTIONS.GAME_SOUND_EFFECT:
          playSound(url);
          break;
        case GAME_WEBVIEW_POST_ACTIONS.GAME_MUSIC_PLAY:
          playSound(url);
          break;
        case GAME_WEBVIEW_POST_ACTIONS.GAME_MUSIC_PAUSE:
          pauseSound(url);
          break;
        default:
          return;
      }

      function onClosePress() {
        if (state.current === GAME_STATE.UNKNOWN) {
          navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        } else {
          closeModalRef.current?.open();
        }
      }

      function onEnd() {
        state.current = GAME_STATE.END;
        const score = url.searchParams.get('score');
        GameContext.setAccumulatedScore(parseInt(score));
        analyticsService.logEvent('game_score_dashboard', {
          userConsumerId,
          score,
        });
        navigation.reset({
          index: 0,
          routes: [{ name: PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_REWARD }],
        });
        // navigation.navigate(PrivateRoutes.EID_AL_FITR_GAME_2025.EIDIYA_REWARD);
      }

      function onStart() {
        state.current = GAME_STATE.PLAYING;
        GameContext.decrementNumberOfAttemptsRemaining();
      }

      function playSound(url) {
        try {
          const soundName = url.searchParams.get('sound');
          var player = soundsPlayer.current?.[soundName];
          if (player) {
            // player.setVolume(0.3);
            player.setCurrentTime(0);
            player.play();
          }
        } catch (error) {}
      }

      function pauseSound(url) {
        try {
          const soundName = url.searchParams.get('sound');
          var player = soundsPlayer.current?.[soundName];
          if (player) {
            player.pause();
          }
        } catch (error) {}
      }
    },
    [webViewRef.current, closeModalRef.current]
  );

  const onAccept = useCallback(() => {
    webViewRef.current?.injectJavaScript?.('stopTimer()');
    setTimeout(() => {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    }, 100);
  }, []);

  const onReject = useCallback(() => {
    if (state.current === GAME_STATE.PLAYING) {
      webViewRef.current?.injectJavaScript?.('startTimer()');
    }
  }, [webViewRef.current]);

  return {
    handleMessage,
    webViewRef,
    closeModalRef,
    onAccept,
    onReject,
    source,
  };
};
