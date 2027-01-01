//@flow
export type ActionButton = {
  screenUrl: string,
  type: 'PRIMARY' | 'SECONDARY' | 'CANCEL',
  textId: string,
  order: number,
};

export type ErrorConfigType = {
  errorType: 'SLIDER' | 'POPUP',
  titleId: string,
  descriptionId: string,
  errorCode: string,
  iconUrl: string,
  actionButtons: Array<ActionButton>,
};

export type ErrorConfigMap = {
  [errorCode: string]: ErrorConfigType,
};
