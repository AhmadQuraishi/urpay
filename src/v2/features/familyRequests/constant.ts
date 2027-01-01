import {FamilyRequestStatusCategory} from './api/types';

export const STATUS_CATEGORIES: Record<
  'PENDING' | 'CLOSED',
  FamilyRequestStatusCategory
> = {
  PENDING: 'PENDING',
  CLOSED: 'CLOSED',
};

export const ITEMS_PER_PAGE = 10;

export const REQUEST_USER_ROLE = {
  RECEIVER: 'RECEIVER',
  REQUESTER: 'REQUESTER',
} as const;

export const REJECT_REASON_CODES = {
  DONT_KNOW_PERSON: '1',
  WRONG_MOBILE: '2',
  OTHER: '3',
} as const;
