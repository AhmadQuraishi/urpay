import { useState, useEffect, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import Clipboard from '@react-native-clipboard/clipboard';
import { Offer } from '../../types';
import { shareOffer, openMaps, openWebsite, extractPromoCode } from '../../utils/functions';
import { dateFormatter } from 'src/util/dateUtil';
import { SetToast } from 'urpay/redux/redux.actions';
import { getOfferDetails } from '../../api/offer';

type DetailsRouteParams = {
  offer?: Offer;
  dataList?: Offer;
  offerId?: string; // Support for deep link navigation
};

const useController = () => {
  const { t } = useTranslation();
  const route = useRoute<RouteProp<{ params: DetailsRouteParams }, 'params'>>();
  const dispatch = useDispatch();

  const [offer, setOffer] = useState<Offer | null>(null);
  const [category, setCategory] = useState<string>('');
  const [isCodeCopied, setIsCodeCopied] = useState<boolean>(false);

  useEffect(() => {
    // Get offer data from route params
    const offerData = route.params?.offer || route.params?.dataList;
    const offerId = route.params?.offerId;

    if (offerData) {
      setOffer(offerData);
    } else if (offerId) {
      // Deep link navigation - fetch offer by ID
      getOfferDetails(offerId)
        .then((fetchedOffer) => {
          if (fetchedOffer) {
            setOffer(fetchedOffer);
          }
        })
        .catch((err) => {
          console.error('Error fetching offer from deep link:', err);
        });
    }
  }, [route.params]);

  // Extract promo code from howToRedeem text
  const promoCode = useMemo(() => {
    if (!offer) return null;
    // First check if there's a direct promoCode field (for backward compatibility)
    if (offer.promoCode) return offer.promoCode;
    // Extract from howToRedeem text
    return extractPromoCode(offer.howToRedeem);
  }, [offer]);

  const handleCopyPromoCode = useCallback(() => {
    if (promoCode) {
      Clipboard.setString(promoCode);
      dispatch(SetToast(t('offers.messages.2'), 'success'));
      setIsCodeCopied(true);

      // Reset after 10 seconds
      setTimeout(() => {
        setIsCodeCopied(false);
      }, 10000);
    }
  }, [promoCode, t, dispatch]);

  const handleShare = useCallback(async () => {
    if (offer) {
      await shareOffer(offer, t);
    }
  }, [offer, t]);

  const handleGetDirections = useCallback(() => {
    if (offer?.location?.lat && offer?.location?.long) {
      openMaps(offer.location.lat, offer.location.long);
    }
  }, [offer]);

  const handleVisitWebsite = useCallback(() => {
    if (offer?.website) {
      openWebsite(offer.website);
    }
  }, [offer]);

  const formattedDate = offer?.to ? dateFormatter(offer.to) : '';
  
  // Check if actual data is available for buttons (actions)
  const hasLocation = offer?.location?.lat &&
    offer.location.lat !== 0 &&
    offer?.location?.long &&
    offer.location.long !== 0;

  const hasWebsite = offer?.website && offer.website.trim() !== '';

  return {
    offer,
    category,
    formattedDate,
    hasLocation,
    hasWebsite,
    promoCode,
    isCodeCopied,
    handleCopyPromoCode,
    handleShare,
    handleGetDirections,
    handleVisitWebsite,
    t,
  };
};

export default useController;

