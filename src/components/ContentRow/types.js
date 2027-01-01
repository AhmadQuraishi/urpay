//@flow

import type {Node} from 'react';

export type ContentRowProps = {
  title: string,
  subTitle: string | Node,
  buttonAction?: () => Promise<void> | void,
  showDivider?: boolean,
  hideButton?: boolean,
};
