import { TEXT_SIZES } from "../text/constants";

const TAG_TYPE = {
  COMPLETED: 'completed',
  ACTIVE: 'active',
  PENDING: 'pending',
  CANCELED: 'canceled',
  DISABLED: 'disabled',
  SELECTED: 'selected',
  DARK: 'dark',
} as const;

const SIZE = TEXT_SIZES

const ICON_SIZES = TEXT_SIZES;

export { TAG_TYPE, SIZE, ICON_SIZES };
