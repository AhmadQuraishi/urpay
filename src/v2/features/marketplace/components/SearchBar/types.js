// @flow

export type SearchBarProps = {
  onTextChanged: (keyword: string) => void,
  isSortOn?: boolean,
  onSortPress?: () => void,
  navigateOnPress?: () => void,
};
