import {useRoute, RouteProp} from '@react-navigation/native';
import {useMemo, useState, useCallback, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import type {GiftRequestType, GiftThemeType} from '../../apis/types';
import {searchSavedContacts} from 'urpay/utils/FUNC/contactUtils';
import moment from 'moment';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {GIFT_CONSTANTS} from '../../constants';
import {GiftDetailsResBodyType} from 'src/v2/features/marketplace/api/marketplace.types';
type RouteParams = {
  giftDetails?: GiftRequestType;
  giftTheme?: GiftThemeType;
  isReceived?: boolean;
};
const useController = () => {
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const dispatch = useDispatch();
  const giftDetails = route.params?.giftDetails;
  const giftTheme = route.params?.giftTheme;
  const isReceived = route.params?.isReceived ?? false;

  const [isClaiming, setIsClaiming] = useState(false);
  const [hasClaimed, setHasClaimed] = useState(false);
  const [storeGiftDetails, setStoreGiftDetails] = useState<
    GiftDetailsResBodyType | undefined
  >();
  const [updatedGiftDetails, setUpdatedGiftDetails] = useState<
    GiftRequestType | undefined
  >(giftDetails);

  const recipientName = useMemo(() => {
    if (!giftDetails) {
      return '';
    }

    const name = isReceived
      ? giftDetails.requesterName
      : giftDetails.receiverName;
    const mobile = isReceived
      ? giftDetails.requesterMobileNumber
      : giftDetails.receiverMobileNumber;

    // Try to get name from saved contacts first
    const contactName = searchSavedContacts(mobile);
    return contactName || name || mobile;
  }, [giftDetails, isReceived]);

  const recipientMobile = useMemo(() => {
    if (!giftDetails) {
      return '';
    }
    return isReceived
      ? giftDetails?.requesterMobileNumber
      : giftDetails?.receiverMobileNumber;
  }, [giftDetails, isReceived]);

  // Generate initials from name
  const recipientInitials = useMemo(() => {
    console.log('recipientName', recipientName);
    if (!recipientName) {
      return '';
    }
    const words = recipientName.trim().split(/\s+/);
    let initials = '';
    if (words.length >= 2) {
      initials = (
        words[0].charAt(0) + words[words.length - 1].charAt(0)
      ).toUpperCase();
    } else {
      initials = recipientName.charAt(0).toUpperCase();
    }
    return initials;
  }, [recipientName]);

  const formattedDateTime = useMemo(() => {
    const details = updatedGiftDetails || giftDetails;
    if (!details?.creationDateAndTime) {
      return '';
    }
    return moment(details?.creationDateAndTime).format(
      'DD.MM.YYYY [at] hh:mm A'
    );
  }, [updatedGiftDetails, giftDetails]);

  // Claim gift API call
  const claimGift = useCallback(async () => {
    if (!giftDetails?.requestId || isClaiming || hasClaimed) {
      return;
    }

    setIsClaiming(true);
    try {
      if (giftDetails?.giftSource === 'Cash') {
        const response = await (API.API_Calls.SendGift.GiftClaim as any)({
          requestId: giftDetails.requestId,
          action: 'CLAIM',
          transactionRequestType: GIFT_CONSTANTS.TRANSACTION_REQUEST_TYPE_CLAIM,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          // Update gift details with claimed status
          setUpdatedGiftDetails({
            ...giftDetails,
            status: 'CLAIMED',
          });
          setHasClaimed(true);
        }
      } else {
        const response = API.API_Calls.Store.dmpMarkEGiftOpened({
          order_id: Number(giftDetails?.requestId),
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          // Update gift details with claimed status
          setUpdatedGiftDetails({
            ...giftDetails,
            status: 'OPENED',
          });
          setHasClaimed(true);
        }
      }
      // Type assertion needed because old API has incorrect type signature
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'warning'));
    } finally {
      setIsClaiming(false);
    }
  }, [giftDetails, isClaiming, hasClaimed, dispatch]);

  // Don't auto-claim - wait for user to interact with animation first
  // The claim will be triggered after animations complete

  // Use updated gift details if available, otherwise use original
  const currentGiftDetails = updatedGiftDetails || giftDetails;
  const fetchStoreGiftDetails = useCallback(async () => {
    if (giftDetails?.giftSource === 'Store') {
      const response = await API.API_Calls.Store.getDMPGiftDetails({
        order_id: Number(giftDetails?.requestId),
        isSender: !isReceived,
      });
      if (response?.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setUpdatedGiftDetails(
          (prev) =>
            ({
              ...prev,
              giftMessage: response?.body?.gift_message,
            }) as GiftRequestType
        );
        setStoreGiftDetails(response?.body);
      }
    }
  }, [dispatch, giftDetails?.giftSource, giftDetails?.requestId, isReceived]);
  useEffect(() => {
    fetchStoreGiftDetails();
  }, [fetchStoreGiftDetails]);

  return {
    giftDetails: currentGiftDetails,
    storeGiftDetails,
    giftTheme,
    recipientName,
    recipientMobile,
    recipientInitials,
    formattedDateTime,
    isReceived,
    isClaiming,
    hasClaimed,
    claimGift,
  };
};

export default useController;
