import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';

export interface IContactListSheetProps {
  onContactSelect?: (contact: {
    mobile: string;
    fullName: string;
    name?: { ar?: string; en?: string };
    isURPay?: boolean;
    profilePic?: string;
    img?: string;
    [key: string]: any;
  }) => void;
  onClose?: () => void;
  providerId?: string; // Provider ID to filter contacts (e.g., '1' for STC, '2' for Zain, '3' for Mobily)
  transactionRequestType?: string; // Transaction request type for fetching recent recharged numbers
  isInternational?: boolean; // If true, show international contacts; otherwise KSA-only
}

export type IContactListSheetRef = BottomSheetRef;

export type ContactFilterMode = 'frequent' | 'all';

export interface ContactItem {
  mobile: string;
  fullName: string;
  name?: { ar?: string; en?: string };
  isURPay?: boolean;
  profilePic?: string;
  img?: string;
  id?: string;
  [key: string]: any;
}

