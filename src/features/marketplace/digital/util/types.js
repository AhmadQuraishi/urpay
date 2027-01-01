//@flow

import getTestId from 'urpay/utils/getTestId';
import type {ContactType} from 'src/redux/types';

type SetStateAction<S> = S | ((prevState: S) => S);
type Dispatch<A> = (value: A) => void;

export type DMPContact = ContactType & {
  memberId?: string,
  isSelected?: boolean,
};

export type DMPContext = {
  submitting: boolean,
  setSubmitting: Dispatch<SetStateAction<boolean>>,
  expenseAmount: number,
  setExpenseAmount: Dispatch<SetStateAction<number>>,
  expenseIconId?: string,
  setExpenseIconId: Dispatch<SetStateAction<string>>,
  expenseName: string,
  setExpenseName: Dispatch<SetStateAction<string>>,
  parentActiveStep: number,
  setParentActiveStep: Dispatch<SetStateAction<number>>,
  selectedContact: Record<string, DMPContact>,
  setSelectedContact: Dispatch<SetStateAction<Record<string, DMPContact>>>,
  amountSplitDetails: Record<string, string>,
  setAmountSplitDetails: Dispatch<SetStateAction<Record<string, string>>>,
  next: () => void,
  expenseId: string,
  dmpIcons: {
    individual: Record<string, string>,
  },
  duplicateName: string,
};

export type DMPAddContactContext = {
  contactActiveStep: number,
  setContactActiveStep: Dispatch<SetStateAction<number>>,
  contactNumber: string,
  setContactNumber: Dispatch<SetStateAction<string>>,
  inviteUser: boolean,
  setInviteUser: Dispatch<SetStateAction<boolean>>,
  isUrPayContact: boolean,
  setIsUrPayContact: Dispatch<SetStateAction<boolean>>,
  contactName: string,
  setContactName: Dispatch<SetStateAction<string>>,
  clearContactState: () => Promise<void> | void,
};

export enum MarketplaceListingTemplate {
  SEARCH = 'search',
  CATEGORY_SEARCH = 'categorySearch',
  YOU_MAY_ALSO_LIKE = 'youMayAlsoLike',
  TOP_SELLING = 'topSelling',
  ALL_PHYSICAL = 'allPhysicalProducts',
}

export enum CartType {
  Normal = 0,
  BuyNow = 1,
  Gift = 2,
}
