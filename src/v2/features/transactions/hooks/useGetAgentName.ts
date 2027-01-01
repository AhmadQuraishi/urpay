import {useMemo, useCallback} from 'react';
import API from 'urpay/api';

export const useGetAgentName = () => {
  const api = useMemo(
    () => ({
      moneyGram: API.API_Calls.MoneyGram,
    }),
    []
  );

  const getAgentName = useCallback(
    async (
      agentId?: string,
      countryCode?: string,
      currency?: string,
      deliveryOption?: string
    ): Promise<string | undefined> => {
      if (!agentId || !countryCode || !currency || !deliveryOption) {
        return undefined;
      }

      try {
        const response = await api.moneyGram.getMoneyGramAgentId({
          agentId,
          countryCode,
          currency,
          deliveryOption,
        });

        if (response.withError || !response.body?.agentName) {
          return undefined;
        }

        return response.body.agentName;
      } catch (error) {
        console.error('Failed to fetch agent name:', error);
        return undefined;
      }
    },
    [api.moneyGram]
  );

  return {getAgentName};
};
