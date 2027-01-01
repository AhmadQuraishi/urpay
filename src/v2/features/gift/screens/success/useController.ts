import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {useCallback, useMemo, useState} from 'react';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {useGiftContext} from '../../context';
import {useTranslation} from 'react-i18next';
import {endGiftMode} from 'src/v2/features/marketplace/util';
import {Util} from 'urpay/utils';
import {useSelector} from 'react-redux';
import {getUserShowingFIrstNameBasedOnLang} from 'urpay/redux/redux.selectors';

type RouteParams = {
  amount: string;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const {resetGiftData, selectedContact, giftMessage, giftFlowType, cart} =
    useGiftContext();
  const {i18n, t} = useTranslation();
  const showingFirstNameBasedOnLang = useSelector(getUserShowingFIrstNameBasedOnLang);
  const [shareImageUri, setShareImageUri] = useState<string | undefined>(
    undefined
  );
  const isCashGift = giftFlowType === 'Cash';
  const storeAmount = String(
    cart?.extension_attributes?.totals?.find(
      (item) => item?.code === 'grand_total'
    )?.value ?? 0
  );
  const amount = isCashGift ? route.params?.amount || '0' : storeAmount;
  // Get contact name based on current language
  const contactName = useMemo(() => {
    if (!selectedContact) {
      return '';
    }
    if (selectedContact.fullName) {
      return selectedContact.fullName;
    }
    if (selectedContact.name) {
      return i18n.language === 'ar'
        ? selectedContact.name.ar
        : selectedContact.name.en;
    }
    return selectedContact.mobile || '';
  }, [selectedContact, i18n.language]);

  // Get contact initials for avatar
  const initials = useMemo(() => {
    if (!contactName) {
      return '?';
    }
    const parts = contactName.trim().split(/\s+/);
    const first = parts[0]?.[0] || '';
    const last = parts.length > 1 ? parts[parts.length - 1][0] || '' : '';
    return `${first}${last}`.toUpperCase() || '?';
  }, [contactName]);

  const handleDone = useCallback(() => {
    resetGiftData();
    endGiftMode();
    navigation.navigate(PRV_Routes.GIFT.DASHBOARD);
  }, [navigation, resetGiftData]);

  const onCaptureImage = useCallback(
    (uri: string) => {
      if (!shareImageUri) {
        setShareImageUri(uri);
      }
    },
    [shareImageUri]
  );

  const handleShare = useCallback(() => {
    if (!shareImageUri) {
      return;
    }
    Util.Functions.ShareImage(
      t('neopGifts.Share.Title'),
      shareImageUri,
      'urpay'
    );
  }, [shareImageUri, t]);

  const storeItems = useMemo(() => {
    return cart?.items?.map((item) => {
      return {
        id: item.item_id,
        title: item.name,
      };
    });
  }, [cart?.items]);

  return {
    amount,
    selectedContact,
    contactName,
    initials,
    giftMessage,
    isCashGift,
    storeItems,
    handleDone,
    handleShare,
    shareImageUri,
    onCaptureImage,
    senderName: showingFirstNameBasedOnLang || '',
  };
};

export default useController;
