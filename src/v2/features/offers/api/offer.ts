import axios from 'axios';
import languageUtil from 'src/util/languageUtil';

const FIREBASE_OFFERS_BASE_URL = 'https://europe-west3-urpay-np101.cloudfunctions.net/getFilteredOffers';

const mapOfferData = (item: any) => ({
    description: languageUtil.translate({
        en: item?.description,
        ar: item?.description_ar,
    }),
    shortDescription: languageUtil.translate({
        en: item?.short_description_en,
        ar: item?.short_description_ar,
    }),
    backgroundUrl: item?.image_en?.[0]?.url,
    merchantName: languageUtil.translate({
        en: item?.merchant?.name,
        ar: item?.merchant?.name_ar,
    }),
    id: item?._id,
    logoUrl: item?.merchant?.url,
    offercategory: item?.offercategory,
    offerCategoryLabel: languageUtil.translate({
        en: item?.category_type?.name_en,
        ar: item?.category_type?.name_ar,
    }),
    offerCategoryValue: item?.category_type?.name_en,
    offerType: item?.type,
    bodyText: languageUtil.translate({
        en: item?.bodyText,
        ar: item?.bodytext_ar,
    }),
    to: item?.to,
    howToRedeem: languageUtil.translate({
        en: item?.howtoredeem,
        ar: item?.howtoredeem_ar,
    }),
    termsAndCondition: languageUtil.translate({
        en: item?.termsandcondition,
        ar: item?.termsandcondition_ar,
    }),
    location: item?.branches?.[0]?.location
        ? {
            lat: item.branches[0].location.latitude,
            long: item.branches[0].location.longitude,
        }
        : undefined,
});

/**
 * Fetches offers from Firebase Cloud Function
 */
export const getFirebaseOffersList = async (category?: string): Promise<any[]> => {
    const categoryParam = category ? `?category=${category}` : '';
    const url = `${FIREBASE_OFFERS_BASE_URL}${categoryParam}`;

    try {
        const response = await axios.get(url);
        const offers = response.data.map(mapOfferData);
        return offers;
    } catch (error: any) {
        console.error('Failed to fetch Firebase offers:', error);
        throw error?.response?.data || error;
    }
};

/**
 * Fetches a single offer by ID from Firebase
 * Note: Fetches all offers and filters by ID since Firebase doesn't have a details endpoint
 */
export const getOfferDetails = async (offerId: string): Promise<any | null> => {
    try {
        // Fetch all offers
        const offers = await getFirebaseOffersList(undefined);

        // Find the specific offer by ID
        const offer = offers.find((item: any) => item.id === offerId);

        if (!offer) {
            throw new Error(`Offer with ID ${offerId} not found`);
        }

        return offer;
    } catch (error: any) {
        console.error('Failed to fetch offer details:', error);
        throw error;
    }
};

