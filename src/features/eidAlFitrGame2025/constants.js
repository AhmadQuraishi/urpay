export const GAME_STEPS = [
  {key: 'one', title: 'Eidiya.Tuto.Label1', icon: 'ediya25GInstOne'},
  {key: 'two', title: 'Eidiya.Tuto.Label2', icon: 'ediya25GInstTwo'},
  {key: 'three', title: 'Eidiya.Tuto.Label3', icon: 'ediya25GInstThree'},
];

export const GAME_INSTRUCTIONS = [
  {
    key: 'four',
    title: 'Eidiya.Tuto.Label4',
    subTitle: 'Eidiya.Tuto.Description2',
    icon: 'ediya25GInstGold',
  },
  {
    key: 'five',
    title: 'Eidiya.Tuto.Label5',
    subTitle: 'Eidiya.Tuto.Description3',
    icon: 'ediya25GInstWood',
  },
  {
    key: 'six',
    title: 'Eidiya.Tuto.Label6',
    subTitle: 'Eidiya.Tuto.Description4',
    icon: 'ediya25GInstBomb',
  },
];

export const GAME_WEBVIEW_POST_ACTIONS = {
  GAME_START: 'start',
  GAME_END: 'end',
  GAME_CLOSE: 'close',
  GAME_SOUND_EFFECT: 'soundEffect',
  GAME_MUSIC_PLAY: 'playMusic',
  GAME_MUSIC_PAUSE: 'stopMusic',
};

export const GAME_STATE = {
  UNKNOWN: 'unknown',
  TUTORIAL: 'tutorial',
  LOADING: 'loading',
  PLAYING: 'playing',
  END: 'end',
};
