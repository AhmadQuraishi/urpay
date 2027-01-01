import {StyleSheet} from 'react-native';
import {
  CHECKBOX_POS,
  CHECKBOX_SIZE,
  CHECKBOX_STATE,
  CHECKBOX_TYPE,
} from './constants';

const rawStyles = (AppStylesV2) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    overflow: 'hidden',
  },
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewWrapper: {
    marginStart: 8,
    flex: 1,
  },
  [CHECKBOX_TYPE.DEFAULT]: {
    color: AppStylesV2.content_inverted,
  },
  [CHECKBOX_TYPE.INVERTED]: {
    color: AppStylesV2.content_disabled,
  },

  [CHECKBOX_SIZE.SMALL]: {
    size: 16,
    borderRadius: 4,
  },
  [CHECKBOX_SIZE.LARGE]: {
    size: 24,
    borderRadius: 8,
  },

  [`${CHECKBOX_TYPE.DEFAULT}_${CHECKBOX_STATE.UNCHECKED}`]: {
    borderColor: AppStylesV2.border_action,
    borderWidth: 2,
    backgroundColor: AppStylesV2.background_light,
  },
  [`${CHECKBOX_TYPE.DEFAULT}_${CHECKBOX_STATE.CHECKED}`]: {
    backgroundColor:  AppStylesV2.border_action,
  },

  [`${CHECKBOX_TYPE.INVERTED}_${CHECKBOX_STATE.UNCHECKED}`]: {
    borderColor: AppStylesV2.background_default,
    borderWidth: 2,
    backgroundColor: AppStylesV2.background_default,
  },
  [`${CHECKBOX_TYPE.INVERTED}_${CHECKBOX_STATE.CHECKED}`]: {
    backgroundColor: AppStylesV2.background_default,
  },

  disabledUnCheck: {
    borderColor: AppStylesV2.button_secondary,
    borderWidth: 2,
    backgroundColor: AppStylesV2.background_light,
  },
  disableCheck: {
    backgroundColor: AppStylesV2.button_secondary,
  },
  [`container_${CHECKBOX_POS.SECONDARY}`]: {
    flexDirection: 'row-reverse',
  },
  ['container_secondary_checked']: {
    backgroundColor: AppStylesV2.button_tertiary,
  },
});

const styles = (AppStylesV2) => {
  const generated = rawStyles(AppStylesV2);
  return StyleSheet.create(generated);
};

export default styles;
