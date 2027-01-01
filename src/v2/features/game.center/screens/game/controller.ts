import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import {
  EVENTS_NAME,
  GAME_STATE,
  GAME_WEBVIEW_POST_ACTIONS,
} from '../../utils/constants';
import gameCenterAPI from '../../api';
import gameCenterAnalytics from '../../utils/analytics';
import GameCenterConfig from '../../utils/config';
import {parseDeepLink} from 'urpay/utils/FUNC/parseURL';
import RNFS from 'react-native-fs';

const Sound = require('react-native-sound');

const useController = () => {
  const navigation = useNavigation<any>();
  const closeModalRef = useRef<any>(null);
  const webViewRef = useRef<any>(null);
  const sounds = GameCenterConfig.getInstance().getSounds();
  const gameUrl = useRef(
    GameCenterConfig.getInstance().getConfig().gameUrl
  ).current;
  const soundsPlayer = useRef<Record<string, any>>({});
  const state = useRef<(typeof GAME_STATE)[keyof typeof GAME_STATE]>(
    GAME_STATE.UNKNOWN
  );

  useEffect(() => {
    const loadSounds = async () => {
      try {
        const cacheDir = RNFS.CachesDirectoryPath;

        for (const [soundName, soundConfig] of Object.entries(sounds)) {
          try {
            const soundUrl =
              typeof soundConfig === 'string'
                ? soundConfig
                : (soundConfig as any)?.url;

            if (!soundUrl) {
              continue;
            }

            const volume =
              typeof soundConfig === 'object'
                ? (soundConfig as any)?.volume ?? 1.0
                : 1.0;

            const urlPath = soundUrl.split('?')[0];
            const extension =
              urlPath.substring(urlPath.lastIndexOf('.')) || '.mp3';
            const fileName = `${soundName}${extension}`;
            const localPath = `${cacheDir}/${fileName}`;

            const fileExists = await RNFS.exists(localPath);

            if (!fileExists) {
              const downloadResult = await RNFS.downloadFile({
                fromUrl: soundUrl,
                toFile: localPath,
              }).promise;

              if (downloadResult.statusCode !== 200) {
                continue;
              }
            }

            const fileInfo = await RNFS.stat(localPath);
            if (fileInfo.size === 0) {
              await RNFS.unlink(localPath);
              continue;
            }

            const sound = new Sound(localPath, '', (error: any) => {
              if (error) {
                console.warn('Sound load error:', error.message);
                return;
              }
              sound.setVolume(volume);
              soundsPlayer.current[soundName] = sound;
            });
          } catch (error) {
            console.warn('Sound loading failed for:', soundName);
          }
        }
      } catch (error) {
        console.error('Sound loading failed', error);
      }
    };
    loadSounds();

    return () => {
      Object.values(soundsPlayer.current).forEach((player: any) => {
        try {
          if (player) {
            player.stop();
            player.release();
          }
        } catch {}
      });
      soundsPlayer.current = {};
    };
  }, []);

  const source = useMemo(() => ({ uri: gameUrl }), [gameUrl]);

  const playSound = useCallback((url: any) => {
    try {
      const soundName = url.searchParams.get('sound');
      const player = soundsPlayer.current?.[soundName];
      if (player) {
        player.setVolume(1);
        player.setCurrentTime(0);
        player.play();
      }
    } catch {}
  }, []);

  const pauseSound = useCallback((url: any) => {
    try {
      const soundName = url.searchParams.get('sound');
      const player = soundsPlayer.current?.[soundName];
      if (player) player.pause();
    } catch {}
  }, []);

  const handleMessage = useCallback(
    (event: any) => {
      try {
        const raw = event?.nativeEvent?.data;
        if (!raw || state.current === GAME_STATE.END) return;
        const url = parseDeepLink(raw);
        const action = url.hostname;

        switch (action) {
          case GAME_WEBVIEW_POST_ACTIONS.GAME_START:
            state.current = GAME_STATE.PLAYING;
            gameCenterAnalytics.logEvent(EVENTS_NAME.GAME_START);
            break;

          case GAME_WEBVIEW_POST_ACTIONS.GAME_END: {
            state.current = GAME_STATE.END;
            const score = url.searchParams.get('score');
            gameCenterAnalytics.logEvent(EVENTS_NAME.GAME_END, {
              game_score: `${score}`,
            });
            gameCenterAPI
              .postUserWalkingData({ score: Number(score) })
              .then((response: any) => {
                navigation.reset({
                  index: 0,
                  routes: [
                    {
                      name: PrivateRoutes.GAME_CENTER.SCORE,
                      params: { score, response },
                    },
                  ],
                });
              })
              .catch(() => {
                navigation.reset({
                  index: 0,
                  routes: [{ name: PrivateRoutes.GAME_CENTER.LEADERBOARD }],
                });
              });
            break;
          }

          case GAME_WEBVIEW_POST_ACTIONS.GAME_CLOSE:
            gameCenterAnalytics.logEvent(EVENTS_NAME.GAME_CLOSE);
            if (state.current === GAME_STATE.UNKNOWN) {
              navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
            } else {
              closeModalRef.current?.open();
            }
            break;

          case GAME_WEBVIEW_POST_ACTIONS.GAME_SOUND_EFFECT:
          case GAME_WEBVIEW_POST_ACTIONS.GAME_MUSIC_PLAY:
            playSound(url);
            break;

          case GAME_WEBVIEW_POST_ACTIONS.GAME_MUSIC_PAUSE:
            pauseSound(url);
            break;
        }
      } catch (error) {
        console.warn('[WebView onMessage error]', error);
      }
    },
    [navigation, playSound, pauseSound]
  );

  const onAccept = useCallback(() => {
    webViewRef.current?.injectJavaScript?.('stopTimer()');
    setTimeout(
      () => navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD),
      100
    );
  }, [navigation]);

  const onReject = useCallback(() => {
    if (state.current === GAME_STATE.PLAYING) {
      webViewRef.current?.injectJavaScript?.('startTimer()');
    }
  }, []);

  return {
    handleMessage,
    webViewRef,
    closeModalRef,
    onAccept,
    onReject,
    source,
  };
};

export default useController;
