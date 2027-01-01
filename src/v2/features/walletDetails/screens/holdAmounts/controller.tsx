import { t } from 'i18next';
import {useCallback, useState} from 'react';
import {useSelector} from 'react-redux';
import {
  ISectionListRequest,
  ISectionListResponse,
  Section,
} from 'src/v2/components/organisms/screenSectionList';
import {
  getIncomingHoldTransactions,
  getOutgoingHoldTransactions,
} from 'src/v2/features/walletDetails/apis';
import {
  HoldCreditTransaction,
  IncomingTransactionsResponse,
  OutgoingTransactionsResponse,
  PendingHoldTransaction,
} from 'src/v2/features/walletDetails/apis/types';
import {getUserWallets} from 'urpay/redux/redux.selectors';

export type OnHoldType = HoldCreditTransaction | PendingHoldTransaction;
const useController = () => {
  const walletDetails = useSelector(getUserWallets);
  const [curentFilter, setCurrentFilter] = useState<'INCOMING' | 'OUTGOING'>(
    'OUTGOING'
  );

  const handleHeaderView = (payload) => {
    setCurrentFilter(payload?.type);
  };

  const fetchOutgoingHolds = async (
    request: ISectionListRequest
  ): Promise<ISectionListResponse<PendingHoldTransaction>> => {
    const limit = 20;
    const offset = request.pagination?.offset || 0;
    const outGoingTrans: OutgoingTransactionsResponse =
      await getOutgoingHoldTransactions(limit, offset);

    const count = outGoingTrans.body.count;
    const nextOffset = offset + limit;

    if (outGoingTrans?.withError) {
      return {
        data: [],
        pagination: {total: 0, offset: 0},
      };
    } else {
      return {
        data: outGoingTrans.body.pendingHoldTransactions,
        pagination: {
          total: count,
          offset: nextOffset,
        },
      };
    }
  };

  const fetchIncomingHolds = async (
    request: ISectionListRequest
  ): Promise<ISectionListResponse<HoldCreditTransaction>> => {
    const limit = 20;
    const offset = request.pagination?.offset || 0;
    const incomingTrans: IncomingTransactionsResponse =
      await getIncomingHoldTransactions(limit, offset, walletDetails[0]?.id);
    const count = incomingTrans.body.count;
    const nextOffset = offset + limit;
    if (incomingTrans?.withError) {
      return {
        data: [],
        pagination: {total: 0, offset: 0},
      };
    } else {
      return {
        data: incomingTrans.body.holdCreditTransactions,
        pagination: {
          total: count,
          offset: nextOffset,
        },
      };
    }
  };

  const fetchData = async (
    request?: ISectionListRequest
  ): Promise<ISectionListResponse<OnHoldType>> => {
    if (!request) {
      request = {};
    }
    if (request.filter?.type === 'INCOMING') {
      return fetchIncomingHolds(request);
    } else {
      return fetchOutgoingHolds(request);
    }
  };

  const groupingFunction = useCallback(
    (data: OnHoldType[]): Section<OnHoldType>[] => {
      if (!data || data.length === 0) {
        return [];
      }

      const grouped: Record<string, OnHoldType[]> = {};

      data.forEach((item) => {
        const letter = t('neopDashboard.TurnOn.Section2'); // needs translation

        if (!grouped[letter]) {
          grouped[letter] = [];
        }
        grouped[letter].push(item);
      });

      return Object.keys(grouped)
        .sort()
        .map((letter) => ({
          title: letter,
          data: grouped[letter],
        }));
    },
    [curentFilter]
  );

  return {curentFilter, fetchData, groupingFunction, handleHeaderView};
};

export default useController;
