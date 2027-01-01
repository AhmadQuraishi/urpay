import { useNavigation } from '@react-navigation/core';
import React, { useCallback, useEffect, useMemo } from 'react';
import { PrivateRoutes } from 'src/routes/RoutesList';
import {
  EVENTS_NAME,
  GAME_STATE,
  GAME_WEBVIEW_POST_ACTIONS,
} from '../../utils/constants';
import { useSelector } from 'react-redux';
import API from 'urpay/api';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';
import gameAnalyticsService from '../../utils/analytics';
import Config from '../../utils/config';
import { parseDeepLink } from 'urpay/utils/FUNC/parseURL';
import i18n from 'src/i18next/i18n';
import RNFS from 'react-native-fs';

var Sound = require('react-native-sound');

export const useController = () => {
  const navigation = useNavigation();
  const closeModalRef = React.useRef();
  const webViewRef = React.useRef();
  const sounds = Config.getInstance().getSounds();
  const gameUrl = React.useRef(
    `${Config.getInstance().getConfig().gameUrl}&lang=${i18n.language}`
  ).current;
  const soundsPlayer = React.useRef({});
  const soundsMetadata = React.useRef({});
  const state = React.useRef(GAME_STATE.UNKNOWN);
  const userConsumerId = useSelector(getUserConsumerId);
  useEffect(() => {
    const loadSounds = async () => {
      try {
        const cacheDir = RNFS.CachesDirectoryPath;

        for (const [soundName, soundConfig] of Object.entries(sounds)) {
          try {
            const soundUrl = soundConfig.url;
            const volume = soundConfig.volume ?? 1.0;

            // Store metadata for later use
            soundsMetadata.current[soundName] = { volume };

            // Extract file extension from URL
            const urlPath = soundUrl.split('?')[0];
            const extension =
              urlPath.substring(urlPath.lastIndexOf('.')) || '.mp3';
            const fileName = `${soundName}${extension}`;
            const localPath = `${cacheDir}/${fileName}`;

            // Check if file already exists in cache
            const fileExists = await RNFS.exists(localPath);

            if (!fileExists) {
              // Download the file from URL
              const downloadResult = await RNFS.downloadFile({
                fromUrl: soundUrl,
                toFile: localPath,
              }).promise;

              if (downloadResult.statusCode !== 200) {
                continue;
              }
            }

            // Verify file exists and has content
            const fileInfo = await RNFS.stat(localPath);

            if (fileInfo.size === 0) {
              await RNFS.unlink(localPath);
              continue;
            }

            // Load sound from local file - use empty string for absolute paths
            const sound = new Sound(localPath, '', (error) => {
              if (error) {
                return;
              }
              soundsPlayer.current[soundName] = sound;
            });
          } catch (error) {}
        }
      } catch (error) {
        console.error('Sound loading failed', error);
      }
    };
    loadSounds();

    // Cleanup function - stop and release all sounds when leaving
    return () => {
      Object.values(soundsPlayer.current).forEach((player) => {
        try {
          if (player) {
            player.stop();
            player.release();
          }
        } catch (error) {
          console.error('Error stopping sound:', error);
        }
      });
      soundsPlayer.current = {};
    };
  }, []);

  const source = useMemo(() => {
    return { uri: gameUrl };
  }, [gameUrl]);

  const handleMessage = React.useCallback(
    (event) => {
      let url;
      try {
        const raw = event?.nativeEvent?.data;
        if (!raw || state.current === GAME_STATE.END) return;
        url = parseDeepLink(raw);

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
      } catch (error) {
        // ✅ Never crash the app
        console.warn('[WebView onMessage error]', error);
      }

      function onClosePress() {
        gameAnalyticsService.logEvent(EVENTS_NAME.GAME_CLOSE);
        if (state.current === GAME_STATE.UNKNOWN) {
          // Stop all sounds before leaving
          Object.values(soundsPlayer.current).forEach((player) => {
            try {
              if (player) {
                player.stop();
              }
            } catch (error) {}
          });
          navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        } else {
          closeModalRef.current?.open();
        }
      }

      async function onEnd() {
        state.current = GAME_STATE.END;

        // Stop all sounds when game ends
        Object.values(soundsPlayer.current).forEach((player) => {
          try {
            if (player) {
              player.stop();
            }
          } catch (error) {}
        });

        const score = url.searchParams.get('score');
        gameAnalyticsService.logEvent(EVENTS_NAME.GAME_END, {
          game_score: `${score}`,
        });
        let response;
        try {
          response = await API.API_Calls.GameContainer.postUserWalkingData({
            score: new Number(score),
          });
          navigation.reset({
            index: 0,

            routes: [
              {
                name: PrivateRoutes.GAME_ROUTES.SCORE,
                params: { score, response },
              },
            ],
          });
        } catch (error) {
          navigation.reset({
            index: 0,

            routes: [{ name: PrivateRoutes.GAME_ROUTES.DASHBOARD }],
          });
        }
      }

      function onStart() {
        state.current = GAME_STATE.PLAYING;
        gameAnalyticsService.logEvent(EVENTS_NAME.GAME_START);
        // GameContext.decrementNumberOfAttemptsRemaining();
      }

      function playSound(url) {
        try {
          const soundName = url.searchParams.get('sound');

          var player = soundsPlayer.current?.[soundName];
          var metadata = soundsMetadata.current?.[soundName];

          if (player) {
            const volume = metadata?.volume ?? 1.0;
            player.setVolume(volume);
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
    // Stop all sounds before leaving
    Object.values(soundsPlayer.current).forEach((player) => {
      try {
        if (player) {
          player.stop();
        }
      } catch (error) {}
    });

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
