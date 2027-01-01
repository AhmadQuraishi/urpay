import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';
import {CardsContextType, CardIssuanceType, AddressLineType} from './types';
import {CardIssuanceFeeType} from '../api/types';
import {useDispatch, useSelector} from 'react-redux';
import {NativeModules} from 'react-native';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import {CardUtils} from '../util';
import Env from 'urpay/env';

const {SamsungPayModule} = NativeModules;

// Timer removed - using local timers in components instead

// Initial state
const initialState: CardsContextType = {
  currentCard: null,
  cardsDetails: null,
  selectedCardType: undefined,
  issuanceType: '',
  braceletColor: undefined,
  addressLine: null,
  sourcePage: null,
  feeDetails: null,
  requestUUID: null,
  otpRequestID: null,
  confirmPin: null,
  canViewCardDetails: false,
  securityInfo: null,
  setCurrentCard: () => {},
  setIssuanceType: () => {},
  setCardsDetails: () => {},
  setCards: () => {},
  setSelectedCardType: () => {},
  setBraceletColor: () => {},
  setAddressLine: () => {},
  setSourcePage: () => {},
  onRefresh: () => {},
  setFeeDetails: () => {},
  vpan: null,
  setRequestUUID: () => {},
  setVpan: () => {},
  setOnRefresh: () => {},
  onSuccess: () => {},
  setOnSuccess: () => {},
  setOtpRequestID: () => {},
  setConfirmPin: () => {},
  getCardDetails: async () => {},
  setCanViewCardDetails: () => {},
  setSecurityInfo: () => {},
};

// Action types
type CardsAction =
  | {type: 'SET_CARDS'; payload: any[]}
  | {type: 'SET_CURRENT_CARD'; payload: any | null}
  | {type: 'SET_CARD_DETAILS'; payload: any | null}
  | {type: 'SET_CARD_FLOW_TYPE'; payload: CardIssuanceType}
  | {type: 'SET_BRACELET_COLOR'; payload?: {value: string; label: string}}
  | {type: 'SET_SELECTED_CARD_TYPE'; payload: 'PHYSICAL' | 'DIGITAL'}
  | {type: 'SET_SELECTED_CITY'; payload: any}
  | {type: 'SET_ADDRESS_LINE'; payload: AddressLineType | null}
  | {type: 'SET_SOURCE_PAGE'; payload: string}
  | {type: 'SET_ON_REFRESH'; payload: () => void}
  | {type: 'SET_VPAN'; payload: string}
  | {type: 'SET_REQUEST_UUID'; payload: string}
  | {type: 'SET_FEE_DETAILS'; payload: CardIssuanceFeeType}
  | {type: 'SET_ON_SUCCESS'; payload: () => void}
  | {type: 'SET_OTP_REQUEST_ID'; payload: string}
  | {type: 'SET_CONFIRM_PIN'; payload: string}
  | {type: 'SET_CAN_VIEW_CARD_DETAILS'; payload: boolean}
  | {type: 'SET_SECURITY_INFO'; payload: any};

// Reducer
const cardsReducer = (
  state: CardsContextType,
  action: CardsAction
): CardsContextType => {
  switch (action.type) {
    case 'SET_CURRENT_CARD':
      return {...state, currentCard: action.payload};
    case 'SET_CARD_DETAILS':
      return {...state, cardsDetails: action.payload};
    case 'SET_SELECTED_CARD_TYPE':
      return {...state, selectedCardType: action.payload};
    case 'SET_CARD_FLOW_TYPE':
      return {...state, issuanceType: action.payload};
    case 'SET_BRACELET_COLOR':
      return {...state, braceletColor: action.payload};
    case 'SET_ADDRESS_LINE':
      return {...state, addressLine: action.payload};
    case 'SET_SOURCE_PAGE':
      return {...state, sourcePage: action.payload};
    case 'SET_ON_REFRESH':
      return {...state, onRefresh: action.payload};
    case 'SET_VPAN':
      return {...state, vpan: action.payload};
    case 'SET_REQUEST_UUID':
      return {...state, requestUUID: action.payload};
    case 'SET_FEE_DETAILS':
      return {...state, feeDetails: action.payload};
    case 'SET_ON_SUCCESS':
      return {...state, onSuccess: action.payload};
    case 'SET_OTP_REQUEST_ID':
      return {...state, otpRequestID: action.payload};
    case 'SET_CONFIRM_PIN':
      return {...state, confirmPin: action.payload};
    case 'SET_CAN_VIEW_CARD_DETAILS':
      return {...state, canViewCardDetails: action.payload};
    case 'SET_SECURITY_INFO':
      return {...state, securityInfo: action.payload};
    default:
      return state;
  }
};

// Create context
const CardsContext = createContext<CardsContextType | undefined>(undefined);

// Provider component
interface CardsContextProviderProps {
  children: ReactNode;
}

export const CardsContextProvider: React.FC<CardsContextProviderProps> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(cardsReducer, initialState);
  const dispatch_redux = useDispatch();
  const consumerId = useSelector(getUserConsumerId);
  // Helper functions for getCardDetails
  const getActiveCardDetails = useCallback(
    async (vPan: string): Promise<any> => {
      try {
        const response = await API.API_Calls.CardsV2.getCardsDetails({
          cardId: vPan,
          customerCode: consumerId,
        });
        if (response.withError) {
          throw response;
        }
        return response;
      } catch (e) {
        const error = e as any;
        dispatch_redux(
          SetToast(API.getErrorMessage(error.errorCode, error), 'danger')
        );
        return error;
      }
    },
    [consumerId, dispatch_redux]
  );

  const getSPayCards = useCallback(async (): Promise<any> => {
    let statusCode;
    let cards: Object[] = [];
    if (
      !Util.Functions.IsIOS() &&
      Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.SPAY)
        .entitled
    ) {
      const config = CardUtils.Functions?.GetSPayConfig();
      try {
        statusCode = await SamsungPayModule.checkStatus(
          config.serviceId || Env.SAMSUNG_SERVICE_ID
        );
      } catch (e) {
        statusCode = -1;
      }
      try {
        cards = await SamsungPayModule.getCardList(
          config.serviceId || Env.SAMSUNG_SERVICE_ID,
          config.issuerName || Env.SAMSUNG_ISSUER_NAME
        );
      } catch (e) {
        console.error({SamsungPayModuleCheckStatusError: e});
      }
    }
    return {
      statusCode,
      cards,
    };
  }, []);

  // Main getCardDetails function
  const getCardDetails = useCallback(
    async (vPan: string) => {
      const [{cards, statusCode}, response] = await Promise.all([
        getSPayCards(),
        getActiveCardDetails(vPan),
      ]);
      const cardDetailsValues = response?.body?.cardDetailsList?.[0];
      const cardDetails = {
        ...(cardDetailsValues?.cardDetails || {}),
        ...(cardDetailsValues?.cardDetails?.responseCardIdentifier || {}),
        ...(cardDetailsValues?.cardProduct || {}),
      };
      const cardDetailsBody = {
        ...cardDetails,
        samsungPayCards: cards,
        statusCode,
      };
      dispatch({type: 'SET_CARD_DETAILS', payload: cardDetailsBody});
    },
    [getSPayCards, getActiveCardDetails]
  );

  // Action creators
  const setCards = useCallback((cards: any[]) => {
    dispatch({type: 'SET_CARDS', payload: cards});
  }, []);

  const setCurrentCard = useCallback((card: any | null) => {
    dispatch({type: 'SET_CURRENT_CARD', payload: card});
  }, []);

  const setCardsDetails = useCallback((cardsDetails: any | null) => {
    dispatch({type: 'SET_CARD_DETAILS', payload: cardsDetails});
  }, []);

  const setSelectedCardType = useCallback((type: 'PHYSICAL' | 'DIGITAL') => {
    dispatch({type: 'SET_SELECTED_CARD_TYPE', payload: type});
  }, []);

  const setIssuanceType = useCallback((type: CardIssuanceType) => {
    dispatch({type: 'SET_CARD_FLOW_TYPE', payload: type});
  }, []);

  const setBraceletColor = useCallback(
    (config?: {value: string; label: string}) => {
      dispatch({type: 'SET_BRACELET_COLOR', payload: config});
    },
    []
  );

  const setAddressLine = useCallback((addressLine: AddressLineType | null) => {
    dispatch({type: 'SET_ADDRESS_LINE', payload: addressLine});
  }, []);

  const setSourcePage = useCallback((page: string) => {
    dispatch({type: 'SET_SOURCE_PAGE', payload: page});
  }, []);

  const setOnRefresh = useCallback((onRefresh: () => void) => {
    dispatch({type: 'SET_ON_REFRESH', payload: onRefresh});
  }, []);

  const setVpan = useCallback((vpan: string) => {
    dispatch({type: 'SET_VPAN', payload: vpan});
  }, []);
  const setRequestUUID = useCallback((requestUUID: string) => {
    dispatch({type: 'SET_REQUEST_UUID', payload: requestUUID});
  }, []);
  const setFeeDetails = useCallback((feeDetails: CardIssuanceFeeType) => {
    dispatch({type: 'SET_FEE_DETAILS', payload: feeDetails});
  }, []);

  const setOnSuccess = useCallback((onSuccess: () => void) => {
    dispatch({type: 'SET_ON_SUCCESS', payload: onSuccess});
  }, []);

  const setOtpRequestID = useCallback((otpRequestID: string) => {
    dispatch({type: 'SET_OTP_REQUEST_ID', payload: otpRequestID});
  }, []);

  const setConfirmPin = useCallback((confirmPin: string) => {
    dispatch({type: 'SET_CONFIRM_PIN', payload: confirmPin});
  }, []);
  const setCanViewCardDetails = useCallback((canViewCardDetails: boolean) => {
    dispatch({type: 'SET_CAN_VIEW_CARD_DETAILS', payload: canViewCardDetails});
  }, []);

  const setSecurityInfo = useCallback((securityInfo: any) => {
    dispatch({type: 'SET_SECURITY_INFO', payload: securityInfo});
  }, []);

  const contextValue: CardsContextType = useMemo(
    () => ({
      ...state,
      setCards,
      setCurrentCard,
      setCardsDetails,
      setSelectedCardType,
      setRequestUUID,
      setFeeDetails,
      setIssuanceType,
      setBraceletColor,
      setVpan,
      setSourcePage,
      setOnRefresh,
      setAddressLine,
      setOnSuccess,
      setOtpRequestID,
      setConfirmPin,
      getCardDetails,
      setSecurityInfo,
      setCanViewCardDetails,
    }),
    [
      state,
      setCards,
      setCurrentCard,
      setCardsDetails,
      setBraceletColor,
      setSelectedCardType,
      setRequestUUID,
      setFeeDetails,
      setVpan,
      setSourcePage,
      setOnRefresh,
      setAddressLine,
      setOnSuccess,
      setOtpRequestID,
      setConfirmPin,
      getCardDetails,
      setSecurityInfo,
      setCanViewCardDetails,
      setIssuanceType,
    ]
  );

  return (
    <CardsContext.Provider value={contextValue}>
      {children}
    </CardsContext.Provider>
  );
};

// Custom hook to use the context
export const useCardsContext = (): CardsContextType => {
  const context = useContext(CardsContext);
  if (context === undefined) {
    throw new Error(
      'useCardsContext must be used within a CardsContextProvider'
    );
  }
  return context;
};

export default CardsContext;
