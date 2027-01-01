import { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import {
  getUserMobile,
  getUserFirstNameAndLastNameBasedOnLang,
  getUserProfilePic,
} from 'urpay/redux/redux.selectors';
import { distribute, createSplitRecord } from '../../../utils/splitUtils';

export type SplitDetailsRouteParams = {
  qattaType: 'single' | 'group';
  selectedIcon: string;
  name: string;
  selectedContacts: Record<string, any>;
  amount: number;
  amountSplitDetails: Record<string, string>;
  groupId?: string;
  transactionId?: string;
};

export const useController = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = route.params as SplitDetailsRouteParams;
  const userMobile = useSelector(getUserMobile);
  const userName = useSelector(getUserFirstNameAndLastNameBasedOnLang);
  const userProfilePic = useSelector(getUserProfilePic);

  const {
    qattaType,
    selectedIcon,
    name,
    selectedContacts,
    amount,
    amountSplitDetails: initialSplitDetails,
    groupId,
    transactionId,
  } = params || {};

  const [splitMode, setSplitMode] = useState<'equal' | 'custom'>('equal');
  const [splitAmounts, setSplitAmounts] = useState<Record<string, string>>(
    initialSplitDetails || {}
  );

  // Current user info
  const currentUser = useMemo(
    () => ({
      mobile: userMobile,
      fullName: userName,
      profilePicture: userProfilePic,
    }),
    [userMobile, userName, userProfilePic]
  );

  // All participants (including current user)
  const allParticipants = useMemo(() => {
    // Filter out current user from contacts (to avoid duplication)
    const contactsList = Object.entries(selectedContacts || {})
      .filter(([mobile]) => mobile !== userMobile)
      .map(([mobile, contact]: [string, any]) => ({
        mobile,
        fullName: contact.fullName,
        profilePicture: contact.img || contact.profilePicture,
        isURPay: contact.isURPay,
      }));

    return [
      { ...currentUser, isCurrentUser: true, isURPay: true }, // Current user is always UrPay
      ...contactsList.map((c) => ({ ...c, isCurrentUser: false })),
    ];
  }, [selectedContacts, currentUser, userMobile]);

  // Participants count (excluding current user for display)
  const participantsCount = useMemo(() => {
    // Count contacts excluding current user
    return Object.keys(selectedContacts || {}).filter((m) => m !== userMobile)
      .length;
  }, [selectedContacts, userMobile]);

  // Recalculate equal split
  const recalculateEqualSplit = useCallback(() => {
    // Get unique mobiles: current user + other contacts (excluding duplicates and disabled - V1 behavior)
    const otherMobiles = Object.keys(selectedContacts || {}).filter((m) => {
      if (m === userMobile) return false;
      const contact = selectedContacts[m];
      // For group members with flags, only include selected & not disabled
      if (contact?.isSelected !== undefined) {
        return contact.isSelected && !contact.isDisabled;
      }
      return true; // For regular contacts, include them
    });
    const allMobiles = [userMobile, ...otherMobiles];
    const splitValues = distribute(amount, allMobiles.length);
    setSplitAmounts(createSplitRecord(allMobiles, splitValues));
  }, [userMobile, selectedContacts, amount]);

  // Initialize split amounts on mount if empty
  useEffect(() => {
    if (Object.keys(splitAmounts).length === 0 && amount > 0) {
      recalculateEqualSplit();
    }
  }, [splitAmounts, amount, recalculateEqualSplit]);

  // Toggle split mode
  const toggleSplitMode = useCallback(
    (mode: 'equal' | 'custom') => {
      setSplitMode(mode);

      if (mode === 'equal') {
        recalculateEqualSplit();
      }
    },
    [recalculateEqualSplit]
  );

  // Update individual amount (for custom mode)
  const updateParticipantAmount = useCallback(
    (mobile: string, value: string) => {
      setSplitAmounts((prev) => ({
        ...prev,
        [mobile]: value,
      }));
    },
    []
  );

  // Calculate totals for validation (round to 2 decimals to avoid floating-point precision issues)
  const currentTotal = useMemo(() => {
    const total = Object.values(splitAmounts).reduce(
      (sum, val) => sum + (parseFloat(val) || 0),
      0
    );
    return Math.round(total * 100) / 100;
  }, [splitAmounts]);

  const isAmountExceeding = useMemo(
    () => currentTotal > amount,
    [currentTotal, amount]
  );
  const isAmountRemaining = useMemo(
    () => currentTotal < amount,
    [currentTotal, amount]
  );
  const amountDifference = useMemo(
    () => Math.abs(amount - currentTotal).toFixed(2),
    [amount, currentTotal]
  );

  // Can proceed to confirmation
  const canProceed = useMemo(() => {
    return !isAmountExceeding && !isAmountRemaining;
  }, [isAmountExceeding, isAmountRemaining]);

  // Navigate to edit icon
  const handleEditIcon = useCallback(() => {
    (navigation as any).navigate('CreateIconSelection', {
      qattaType,
      selectedIcon,
      selectedContacts,
      groupId,
      name,
      amount,
      splitMode,
      splitAmounts,
      isEditMode: true,
      transactionId,
    });
  }, [
    navigation,
    qattaType,
    selectedIcon,
    selectedContacts,
    groupId,
    name,
    amount,
    splitMode,
    splitAmounts,
    transactionId,
  ]);

  // Navigate to edit participants
  const handleEditParticipants = useCallback(() => {
    (navigation as any).navigate('CreateContactSelection', {
      qattaType,
      selectedIcon,
      name,
      selectedContacts,
      groupId,
      amount,
      splitMode,
      splitAmounts,
      isEditMode: true,
      transactionId,
    });
  }, [
    navigation,
    qattaType,
    selectedIcon,
    name,
    selectedContacts,
    groupId,
    amount,
    splitMode,
    splitAmounts,
    transactionId,
  ]);

  // Navigate to edit name
  const handleEditName = useCallback(() => {
    (navigation as any).navigate('CreateNameEntry', {
      qattaType,
      selectedIcon,
      initialName: name,
      selectedContacts,
      groupId,
      amount,
      splitMode,
      splitAmounts,
      isEditMode: true,
      transactionId,
    });
  }, [
    navigation,
    qattaType,
    selectedIcon,
    name,
    selectedContacts,
    groupId,
    amount,
    splitMode,
    splitAmounts,
    transactionId,
  ]);

  // Navigate to confirmation
  const handleNext = useCallback(() => {
    (navigation as any).navigate('CreateConfirmation', {
      qattaType,
      selectedIcon,
      name,
      selectedContacts,
      amount,
      amountSplitDetails: splitAmounts,
      groupId,
      transactionId,
    });
  }, [
    navigation,
    qattaType,
    selectedIcon,
    name,
    selectedContacts,
    amount,
    splitAmounts,
    groupId,
    transactionId,
  ]);

  return {
    selectedIcon,
    name,
    allParticipants,
    participantsCount,
    splitMode,
    splitAmounts,
    canProceed,
    isAmountExceeding,
    isAmountRemaining,
    amountDifference,
    toggleSplitMode,
    updateParticipantAmount,
    handleEditIcon,
    handleEditParticipants,
    handleEditName,
    handleNext,
  };
};
