import { getScreenHight } from "urpay/utils/dimensionsUtil";

export type BottomSheetSize = 'S' | 'M' | 'L';

export const BOTTOM_SHEET_SIZES: Record<BottomSheetSize, number> = {
  S: 375,
  M: 475,
  L: getScreenHight(90),
};