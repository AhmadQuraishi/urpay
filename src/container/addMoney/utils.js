import API from 'src/api';
import {SetSavedCards} from 'src/redux/redux.actions';
import {Util} from 'src/util';

import {RootReducer} from '../../../App';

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
      const response = await API.API_Calls.Payments.getConsumerSavedCard({
        consumerPartyId: consumerId,
      });

      if (response.withError === true) {
        RootReducer.dispatch(SetSavedCards([]));
        return;
      }

      RootReducer.dispatch(SetSavedCards(response.body));
    } catch (e) {
      console.error(e);
    }
  };

  GetPreAuthAmount = () => {
    return Util.RemoteConfig.getAutoTopupConfig().preAuthAmount || 1;
  };

  CreateCardConfig = (cardInfo, cvv) => {

    const sanitizedCardNumber = cardInfo.cardNumber?.replace(/\s+/g, '') || '';
    const expiryDate = cardInfo.expiry || '';
    const cardAlias = cardInfo.cardAlias || '';

    return {
      ...cardInfo,
      cardNumber: sanitizedCardNumber,
      cvv2: cvv,
      savedCardInfo: {
        ...cardInfo.savedCardInfo,
        cvv2: cvv,
      },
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
}

export const topupUtils = new Utils();
