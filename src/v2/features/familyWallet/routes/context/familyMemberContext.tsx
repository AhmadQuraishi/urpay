import React, {createContext, useContext, useReducer, useState} from 'react';
import {
  NEW_ACCOUNT_DETAILS,
  SELECTED_ACCOUNT,
  RESET_DATA,
  TOPUP,
  MISSION_ICONS,
  ADD_MISION,
  AUTO_TOPUP,
  MISSION_REWARD,
} from './familyConstants';
import {FamilyMemberData, Action} from './types';

type ContextType = {
  data: FamilyMemberData;
  dispatch: React.Dispatch<Action>;
  resetData: () => void;
};

const reducer = (state: FamilyMemberData, action: Action): FamilyMemberData => {
  switch (action.type) {
    case NEW_ACCOUNT_DETAILS:
      return {
        ...state,
        newAccount: {...state.newAccount, ...action.payload},
      };

    case SELECTED_ACCOUNT:
      return {
        ...state,
        selectedAccount: {
          ...state?.selectedAccount,
          ...action?.payload.account,
        },
      };

    case TOPUP:
      return {
        ...state,
        topup: {
          ...state.topup,
          ...action.payload,
          topupDetails: {
            ...state.topup?.topupDetails,
            ...action.payload?.topupDetails,
          },
        },
      };

    case RESET_DATA:
      return {};

    case MISSION_ICONS:
      return {
        ...state,
        missionIcons: {
          ...state?.missionIcons,
          ...action.payload,
        },
      };

    case ADD_MISION:
      return {
        ...state,
        addMission: {
          ...state?.addMission,
          ...action.payload,
        },
      };

      case AUTO_TOPUP:
        return {
          ...state,
          autoTopup: {
            ...state?.autoTopup,
            ...action.payload,
          },
        };

    case MISSION_REWARD:
      return {
        ...state,
        missionReward: {
          ...state?.missionReward,
          ...action.payload,
        },
      };

    default:
      return state;
  }
};

const FamilyMemberContext = createContext<ContextType | null>(null);

export const FamilyMemberProvider = ({children}: any) => {
  const [data, dispatch] = useReducer(reducer, {});

  const resetData = () => dispatch({type: RESET_DATA});

  return (
    <FamilyMemberContext.Provider value={{data, dispatch, resetData}}>
      {children}
    </FamilyMemberContext.Provider>
  );
};

export const useFamilyMember = () => {
  const context = useContext(FamilyMemberContext);

  if (!context) {
    throw new Error('useFamilyMember must be used inside FamilyMemberProvider');
  }

  return context;
};
