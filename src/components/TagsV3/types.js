// @flow

export type TagsProps = {
  type?:
    | 'selected'
    | 'active'
    | 'completed'
    | 'pending'
    | 'canceled'
    | 'disabled',

  withIcon?: boolean,
  textKey?: string,
  overridedIconName?: string,
};
