import {CardConfig} from 'src/v2/features/cards/types';
import {CARD_TYPE_ORDER} from './constants';

export type IssuanceCard = CardConfig & {
  id: any;
  isEligible: boolean;
  isLimitExceeded: boolean;
};

/** Shared empty reference so an unselected type never allocates a new array. */
export const EMPTY_CARDS: IssuanceCard[] = [];

export const isCardEligible = (eligibility: any[], productCode: string) => {
  const product: any = eligibility.find(
    (item: any) => item.cardProduct === productCode
  );
  return product?.eligibleCount ? product?.eligibleCount !== 0 : false;
};

export const isLimitExceeded = (eligibility: any[], productCode: string) =>
  eligibility.find(
    (card: any) =>
      card.cardProduct == productCode &&
      card.eligibleCount == 0 &&
      card.disableReason &&
      card.waitingExpiryDate
  );

export const groupCardsByType = (cards: IssuanceCard[]) => {
  const groups = new Map<string, IssuanceCard[]>();
  cards.forEach((card) => {
    if (!card.type) {
      return;
    }
    const group = groups.get(card.type);
    if (group) {
      group.push(card);
    } else {
      groups.set(card.type, [card]);
    }
  });
  return groups;
};

export const orderCardTypes = (types: string[]) => [
  ...CARD_TYPE_ORDER.filter((type) => types.includes(type)),
  ...types.filter((type) => !CARD_TYPE_ORDER.includes(type)),
];
