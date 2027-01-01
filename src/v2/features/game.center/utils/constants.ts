export const GAME_WEBVIEW_POST_ACTIONS = {
  GAME_START: 'start',
  GAME_END: 'end',
  GAME_CLOSE: 'close',
  GAME_SOUND_EFFECT: 'soundEffect',
  GAME_MUSIC_PLAY: 'playMusic',
  GAME_MUSIC_PAUSE: 'stopMusic',
} as const;

export const GAME_STATE = {
  UNKNOWN: 'unknown',
  TUTORIAL: 'tutorial',
  LOADING: 'loading',
  PLAYING: 'playing',
  END: 'end',
} as const;

export const GAME_STATUS = {
  RUNNING: 'running',
  NOT_STARTED: 'notStarted',
  PAUSED: 'paused',
  ENDED: 'ended',
} as const;

export const EVENTS_NAME = {
  TERMS_AND_CONDITIONS: 'GAME_CLICK_TC',
  GAME_START: 'GAME_START',
  GAME_END: 'GAME_END',
  MORE_CLICK_ATTEPTS: 'GAME_CLICK_MORE_ATTEPTS',
  MORE_SELECT_ITEM_ATTEPTS: 'GAME_SELECT_ITEM_MORE_ATTEPTS',
  MORE_ITEM_ATTEPTS_EXCUTED: 'GAME_ITEM_MORE_ATTEPTS_EXCUTED',
  GAME_CLOSE: 'GAME_CLOSE',
} as const;

export const MORE_ATTEMPTS_CLICK = 'moreAttempsClick';
