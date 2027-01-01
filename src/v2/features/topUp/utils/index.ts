import API from 'src/api';
import { SetSavedCards } from 'src/redux/redux.actions';
import { Util } from 'src/util';

import { RootReducer } from '../../../../../App';
class Utils {
  ValidateAmount = (number, whole = 5, decimal = 2) => {
    return new RegExp(`^\\d{0,${whole}}(?:\\.\\d{0,${decimal}})?$`).test(
      number,
    );
  };

  DefaultCard = (cards) => cards?.find?.((card) => card.isPrimary === true);

  CardData = (defaultCardFilter) => {
    return {
      savedCardInfo: {
        cardId: defaultCardFilter.savedCardId || defaultCardFilter.id,
        ...defaultCardFilter,
      },
      saveCardFlag: 'Y',
    };
  };

  GetSavedCards = async () => {
    try {
      const consumerId = RootReducer.getState().UserDetails?.consumerId;
      const response = await API.API_Calls.TopUp.getConsumerSavedCard({
        consumerPartyId: consumerId,
      });

      if (response.withError === true) {
        RootReducer.dispatch(SetSavedCards({}));
        return;
      }

      RootReducer.dispatch(SetSavedCards(response.body));
    } catch (e) {
      console.error(e);
    }
  };

  GetPreAuthAmount = () => {
    const config = Util.RemoteConfig.getAutoTopupConfig();
    return (config as any)?.preAuthAmount || 1;
  };

  CreateCardConfig = (cardInfo, cvv) => {

    const sanitizedCardNumber = cardInfo.cardNumber?.replace(/\s+/g, '') || '';
    const expiryDate = cardInfo.expiry || '';
    const cardAlias = cardInfo.cardAlias || '';

    return {
      ...cardInfo,
      cardNumber: sanitizedCardNumber,
      cvv2: cvv,
      expiry: expiryDate,
      cardAlias: cardAlias,
    };
  };

  GetTxnType = (cardNumber: string) => {
    const type = Util.Functions.GetCreditCardType(cardNumber);
    switch (type) {
      case Util.Constants.CREDIT_CARD_TYPES.MADA:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA;
      case Util.Constants.CREDIT_CARD_TYPES.VISA:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA;
      case Util.Constants.CREDIT_CARD_TYPES.MASTER:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER;
      default:
        return Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA;
    }
  };

  convertExpiryDate = (expiryDate: string | Date) => {
    let formattedExpiry = '';
    if (expiryDate instanceof Date) {
      const month = String(expiryDate.getMonth() + 1).padStart(2, '0');
      const year = String(expiryDate.getFullYear()).slice(-2); // Last 2 digits
      formattedExpiry = `${month}/${year}`;
    } else if (typeof expiryDate === 'string') {
      formattedExpiry = expiryDate;
    }
    return formattedExpiry;
  };

  /**
   * Unified card data utility to handle both saved card and direct card formats
   * @param cardInfo - Card information in either format
   * @returns Unified card data object
   */
  getUnifiedCardData = (cardInfo: any) => {
    if (!cardInfo) return null;

    // Check if it's a saved card format
    if (cardInfo.saveCardFlag === 'Y' && cardInfo.savedCardInfo) {
      return {
        // Direct access fields
        cardNumber: cardInfo.savedCardInfo.maskedCardNumber,
        cardHolderName: cardInfo.savedCardInfo.cardHolderName,
        expiry: cardInfo.savedCardInfo.expiry,
        cvv: cardInfo.savedCardInfo.cvv,
        cardAlias: cardInfo.savedCardInfo.cardAlias,
        cardId: cardInfo.savedCardInfo.cardId,
        savedCardId: cardInfo.savedCardInfo.savedCardId,
        cardNetwork: cardInfo.savedCardInfo.cardNetwork,
        type: cardInfo.savedCardInfo.type,
        isPrimary: cardInfo.savedCardInfo.isPrimary,
        isMitEnabled: cardInfo.savedCardInfo.isMitEnabled,
        userPGToken: cardInfo.savedCardInfo.userPGToken,
        recurringPaymentsCustId: cardInfo.savedCardInfo.recurringPaymentsCustId,
        
        // Flags
        saveCard: true,
        saveCardFlag: 'Y',
        
        // Additional fields
        nickname: cardInfo.savedCardInfo.cardAlias, // Use cardAlias as nickname
        isFav: cardInfo.savedCardInfo.isPrimary,
        
        // Keep original structure for backward compatibility
        savedCardInfo: cardInfo.savedCardInfo,
      };
    } else {
      // Direct card format - return as is with some normalization
      return {
        ...cardInfo,
        saveCard: cardInfo.saveCard || false,
        saveCardFlag: cardInfo.saveCardFlag || 'N',
        nickname: cardInfo.nickname || cardInfo.cardAlias,
        isFav: cardInfo.isFav || cardInfo.isPrimary || false,
      };
    }
  };

  /**
   * Get card number from unified card data
   * @param cardInfo - Unified card data
   * @returns Card number (masked or full)
   */
  getCardNumber = (cardInfo: any) => {
    if (!cardInfo) return null;
    return cardInfo.cardNumber;
  };

  /**
   * Get card holder name from unified card data
   * @param cardInfo - Unified card data
   * @returns Card holder name
   */
  getCardHolderName = (cardInfo: any) => {
    if (!cardInfo) return null;
    return cardInfo.cardHolderName;
  };

  /**
   * Get card ID from unified card data
   * @param cardInfo - Unified card data
   * @returns Card ID
   */
  getCardId = (cardInfo: any) => {
    if (!cardInfo) return null;
    return cardInfo.cardId || cardInfo.savedCardId;
  };

  /**
   * Check if card is a saved card
   * @param cardInfo - Unified card data
   * @returns Boolean indicating if it's a saved card
   */
  isSavedCard = (cardInfo: any) => {
    if (!cardInfo) return false;
    return cardInfo.saveCardFlag === 'Y' || cardInfo.saveCard === true;
  };
}

export const topupUtils = new Utils();
