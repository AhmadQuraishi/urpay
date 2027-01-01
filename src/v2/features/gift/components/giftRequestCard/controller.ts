import {useEffect, useMemo, useState} from 'react';
import type {GiftRequestType, GiftThemeType} from '../../apis/types';
import {getGiftTypesFromFirebase} from '../../utils/firebaseController';
import {formatTimeAgoOrDate} from 'src/util/dateUtil';

export type GiftStatusBadge = {
  label: string;
  type: 'primary_disabled' | 'secondary_default' | 'negative_state';
};

const useController = (item: GiftRequestType, isSent: boolean) => {
  const [giftTheme, setGiftTheme] = useState<GiftThemeType | null>(null);

  useEffect(() => {
    const fetchGiftTheme = async () => {
      if (!item.giftType || !item.giftTheme) {
        return;
      }

      try {
        const giftTypes = await getGiftTypesFromFirebase();
        const matchingType = giftTypes.find(
          (type) => type.giftTypeKey === item.giftType
        );

        let matchingTheme = matchingType?.themes?.find(
          (theme) => theme.themeId === item.giftTheme
        );

        // If not found by themeId, try using giftTheme as array index (0, 1, 2, etc.)
        if (!matchingTheme && item.giftTheme !== undefined && matchingType?.themes) {
          const themeIndex = parseInt(item.giftTheme, 10);
          if (!isNaN(themeIndex) && themeIndex >= 0 && themeIndex < matchingType.themes.length) {
            matchingTheme = matchingType.themes[themeIndex];
          }
        }

        if (matchingTheme) {
          setGiftTheme(matchingTheme);
        }
      } catch (error) {}
    };

    fetchGiftTheme();
  }, [item.giftType, item.giftTheme]);

  const displayName = useMemo(() => {
    return isSent ? item.receiverName : item.requesterName;
  }, [isSent, item.receiverName, item.requesterName]);

  const formattedTimeAgo = useMemo(() => {
    const date = (item as any).creationDateAndTime ?? (item as any).createdAt;
    if (!date) {
      return '';
    }
    return formatTimeAgoOrDate(date);
  }, [item]);

  const giftTypeLabel = useMemo(() => {
    return item.giftSource === 'Store' ? 'Store Gift' : 'Money Gift';
  }, [item.giftSource]);

  const statusBadge = useMemo<GiftStatusBadge | null>(() => {
    const {status} = item;
    if (status === 'CLAIMED' || status === 'OPENED') {
      return {label: 'Opened.Status', type: 'primary_disabled'};
    }

    if (
      status === 'PENDING' ||
      status === 'PENDING_INVITATION' ||
      status === 'NOT_OPENED'
    ) {
      return {label: 'NotOpened.Status', type: 'secondary_default'};
    }

    if (status === 'EXPIRED') {
      return {label: 'Expired.Status', type: 'negative_state'};
    }

    return null;
  }, [item]);

  return {
    giftTheme,
    displayName,
    formattedTimeAgo,
    giftTypeLabel,
    statusBadge,
  };
};

export default useController;
