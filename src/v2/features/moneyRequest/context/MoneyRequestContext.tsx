import React, {createContext, useContext, useState, useCallback, ReactNode} from 'react';
import type {ContactType, SelectedContactType, MultiContactData} from '../types';

type MoneyRequestContextType = {
  // Contact data - support multiple contacts
  selectedContacts: Record<string, SelectedContactType>;
  setSelectedContacts: (contacts: Record<string, SelectedContactType>) => void;
  addContact: (contact: SelectedContactType) => void;
  removeContact: (mobile: string) => void;
  clearContacts: () => void;

  // Amount - single amount for single contact flow
  requestAmount: string;
  setRequestAmount: (amount: string) => void;

  // Multi-contact data (for multiple contacts flow)
  multiContactData: MultiContactData | null;
  setMultiContactData: (data: MultiContactData | null) => void;

  // Message/Note
  requestNote: string;
  setRequestNote: (note: string) => void;

  // Flow control
  isEditing: boolean;
  setIsEditing: (isEditing: boolean) => void;

  // Unsaved number flow state (matching old RequestMoneyV2)
  newContact: string; // The new mobile number being added
  setNewContact: (mobile: string) => void;
  contactName: string; // Name for the new contact
  setContactName: (name: string) => void;
  contactUser: ContactType | null; // User info from API
  setContactUser: (user: ContactType | null) => void;
  localContactsList: SelectedContactType[]; // Locally added contacts
  setLocalContactsList: (contacts: SelectedContactType[]) => void;
  addLocalContact: (contact: SelectedContactType) => void;

  // Reset all data
  resetMoneyRequestData: () => void;
};

const MoneyRequestContext = createContext<MoneyRequestContextType | undefined>(undefined);

export const MoneyRequestProvider: React.FC<{children: ReactNode}> = ({children}) => {
  const [selectedContacts, setSelectedContacts] = useState<Record<string, SelectedContactType>>({});
  const [requestAmount, setRequestAmount] = useState<string>('');
  const [multiContactData, setMultiContactData] = useState<MultiContactData | null>(null);
  const [requestNote, setRequestNote] = useState<string>('');
  const [isEditing, setIsEditing] = useState<boolean>(false);
  
  // Unsaved number flow state (matching old RequestMoneyV2)
  const [newContact, setNewContact] = useState<string>('');
  const [contactName, setContactName] = useState<string>('');
  const [contactUser, setContactUser] = useState<ContactType | null>(null);
  const [localContactsList, setLocalContactsList] = useState<SelectedContactType[]>([]);

  const addContact = useCallback((contact: SelectedContactType) => {
    setSelectedContacts((prev) => ({
      ...prev,
      [contact.mobile]: contact,
    }));
  }, []);

  const removeContact = useCallback((mobile: string) => {
    setSelectedContacts((prev) => {
      const updated = {...prev};
      delete updated[mobile];
      return updated;
    });
    // Also remove from multiContactData if exists
    setMultiContactData((prev) => {
      if (!prev?.contacts) return prev;
      const updatedContacts = prev.contacts.filter((c) => c.mobile !== mobile);
      const total = updatedContacts.reduce((sum, c) => sum + Number(c.amount), 0);
      return {contacts: updatedContacts, total};
    });
  }, []);

  const clearContacts = useCallback(() => {
    setSelectedContacts({});
  }, []);

  const addLocalContact = useCallback((contact: SelectedContactType) => {
    setLocalContactsList((prev) => {
      const exists = prev.find((c) => c.mobile === contact.mobile);
      if (exists) return prev;
      return [...prev, contact];
    });
  }, []);

  const resetMoneyRequestData = useCallback(() => {
    setSelectedContacts({});
    setRequestAmount('');
    setMultiContactData(null);
    setRequestNote('');
    setIsEditing(false);
    setNewContact('');
    setContactName('');
    setContactUser(null);
    setLocalContactsList([]);
  }, []);

  return (
    <MoneyRequestContext.Provider
      value={{
        selectedContacts,
        setSelectedContacts,
        addContact,
        removeContact,
        clearContacts,
        requestAmount,
        setRequestAmount,
        multiContactData,
        setMultiContactData,
        requestNote,
        setRequestNote,
        isEditing,
        setIsEditing,
        newContact,
        setNewContact,
        contactName,
        setContactName,
        contactUser,
        setContactUser,
        localContactsList,
        setLocalContactsList,
        addLocalContact,
        resetMoneyRequestData,
      }}>
      {children}
    </MoneyRequestContext.Provider>
  );
};

export const useMoneyRequestContext = () => {
  const context = useContext(MoneyRequestContext);
  if (!context) {
    throw new Error('useMoneyRequestContext must be used within a MoneyRequestProvider');
  }
  return context;
};

export default MoneyRequestContext;
