export const CARD_TYPE_ORDER = ['VISA', 'MADA', 'BRACELET'];

export const CARD_TYPE_LABELS: Record<string, string> = {
  VISA: 'Visa.Tab',
  MADA: 'Mada.Tab',
  BRACELET: 'MadaBracelete.Tab',
};

/** Chip minHeight (40) + the gap above the filter row (page_padding, 16). */
export const TAB_BAR_HEIGHT = 56;

/** Card size relative to the 375 x 815 design frame. */
export const CARD_WIDTH_RATIO = 248 / 375;
export const CARD_HEIGHT_RATIO = 434 / 815;

/**
 * Gap between two cards. Together with the card width it drives how much of the
 * neighbouring cards peeks in: peek = (screenWidth - cardWidth) / 2 - CARD_GAP.
 */
export const CARD_GAP = 24;
