const BUTTON_TYPES = {
  PRIMARY_DEFAULT: 'primary_default',
  PRIMARY_DISABLED: 'primary_disabled',
  SECONDARY_DISABLED: 'secondary_disabled',
  SECONDARY_DEFAULT: 'secondary_default',
  NEGATIVE_STATE: 'negative_state',
  NEGATIVE_TEXT_STATE: 'negative_text_state',
  POSITIVE_STATE: 'positive_state',
  SECONDARY_OUTLINE: 'secondary_outline',
  OUTLINED_DISABLED: 'outlined_disabled',
  TERTIARY_DEFAULT: 'tertiary_default',
  TERTIARY_DISABLED: 'tertiary_disabled',
  HERO_DEFAULT_1: 'hero_default_1',
  HERO_DEFAULT_2: 'hero_default_2',
  TEXT_ACTION: 'text_action',
  ICON_BUTTON: 'icon_button', // LIGHT ICON AND 10% LIGHT BACKGROUND
  ICON_ACTION: 'icon_action',
  ICON_SECONDARY: 'icon_secondary', // DARK ICON AND LIGHT BACKGROUND
  NEGATIVE_DARK_STATE: 'negative_dark_state',
  HEADER_ACTION_ICON: 'header_action_icon',
  HEADER_DEFAULT_ICON: 'header_default_icon',
} as const;

const BUTTON_APPEARANCE = {
  SMALL: 'button_small',
  MEDIUM: 'button_medium',
  LARGE: 'button_large',
  INPUT_FIELD_BUTTON: 'input_field_button',
} as const;

const ICON_POSITION = {
  START: 'row',
  END: 'row-reverse',
} as const;

const BUTTON_DISABLED = 'disabled';

const TEXT_TYPE = '.text';

export {
  BUTTON_TYPES,
  TEXT_TYPE,
  BUTTON_DISABLED,
  BUTTON_APPEARANCE,
  ICON_POSITION,
};
