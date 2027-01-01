import React, {createContext, useContext, useState, useCallback, ReactNode} from 'react';
import type {GiftThemeType, GiftGallaryType, ContactType} from '../apis/types';
import { useSelector } from 'react-redux';
import { getSendGift } from 'urpay/redux/redux.selectors';
import { SendGiftType } from 'urpay/redux/types';
import { DMPCartTotalResponse } from 'src/v2/features/marketplace/api/marketplace.types';

type SelectedGiftType = {
  giftTypeId: string;
  giftTypeKey: string;
  themeData: GiftThemeType;
};

type GiftContextType = {
  // Contact data
  selectedContact: ContactType | null;
  setSelectedContact: (contact: ContactType | null) => void;

  // Gift configuration
  selectedGift: SelectedGiftType | null;
  setSelectedGift: (gift: SelectedGiftType | null) => void;
  
  giftMessage: string;
  setGiftMessage: (message: string) => void;
  
  giftAmount: string;
  setGiftAmount: (amount: string) => void;

  // Gift types from Firebase
  giftTypes: GiftGallaryType[];
  setGiftTypes: (types: GiftGallaryType[]) => void;

  // Flow control
  isEditing: boolean;
  setIsEditing: (isEditing: boolean) => void;

  cart: DMPCartTotalResponse;
  setCart: (cart: DMPCartTotalResponse) => void;
  
  // Reset all gift data
  resetGiftData: () => void;

  giftFlowType: SendGiftType;
};

const GiftContext = createContext<GiftContextType | undefined>(undefined);

export const GiftProvider: React.FC<{children: ReactNode}> = ({children}) => {
  const [selectedContact, setSelectedContact] = useState<ContactType | null>(null);
  const [selectedGift, setSelectedGift] = useState<SelectedGiftType | null>(null);
  const [giftMessage, setGiftMessage] = useState<string>('');
  const [giftAmount, setGiftAmount] = useState<string>('');
  const [giftTypes, setGiftTypes] = useState<GiftGallaryType[]>([]);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const giftFlowType: SendGiftType =
    useSelector(getSendGift)?.giftTypeKey ?? 'Cash';
  const [cart, setCart] = useState<DMPCartTotalResponse>(
    {} as DMPCartTotalResponse
  );

  const resetGiftData = useCallback(() => {
    setSelectedContact(null);
    setSelectedGift(null);
    setGiftMessage('');
    setGiftAmount('');
    setIsEditing(false);
  }, []);

  return (
    <GiftContext.Provider
      value={{
        selectedContact,
        setSelectedContact,
        selectedGift,
        setSelectedGift,
        giftMessage,
        setGiftMessage,
        giftAmount,
        setGiftAmount,
        giftTypes,
        setGiftTypes,
        isEditing,
        setIsEditing,
        resetGiftData,
        giftFlowType,
        cart,
        setCart,
      }}>
      {children}
    </GiftContext.Provider>
  );
};

export const useGiftContext = () => {
  const context = useContext(GiftContext);
  if (!context) {
    throw new Error('useGiftContext must be used within a GiftProvider');
  }
  return context;
};

export default GiftContext;
