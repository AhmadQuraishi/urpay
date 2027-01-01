import {useCallback, useEffect, useState} from 'react';
import {
  getIncomingHoldTransactions,
  getOutgoingHoldTransactions,
} from '../../../apis';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {mappingIncoming, mappingOnHold} from '../../../utils/handleOnHolds';
import {useTheme} from 'src/Theme/useTheme';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {
  HoldCreditTransaction,
  IncomingTransactionsResponse,
  OutgoingTransactionsResponse,
  PendingHoldTransaction,
} from '../../../apis/types';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';

const useController = () => {
  const [outgoingHolds, setOutgoingHolds] = useState<IKeyValViewProps[]>([]);
  const [incomingHolds, setIncomingHolds] = useState<IKeyValViewProps[]>([]);
  const {AppStylesV2} = useTheme();
  const walletDetails = useSelector(getUserWallets);

  const [isLoading, setIsLoading] = useState(true);
  const navigation = useNavigation<any>();

  const fetchOutgoingTransations = useCallback(
    async (
      limit: number,
      offset: number
    ): Promise<PendingHoldTransaction[]> => {
      const outGoingTrans: OutgoingTransactionsResponse =
        await getOutgoingHoldTransactions(limit, offset);
      if (outGoingTrans?.withError || outGoingTrans?.body?.count === 0) {
        return [];
      } else {
        return outGoingTrans?.body?.pendingHoldTransactions;
      }
    },
    []
  );

  const fetchIncomingTransations = useCallback(
    async (limit: number, offset: number): Promise<HoldCreditTransaction[]> => {
      const incomingHolds: IncomingTransactionsResponse =
        await getIncomingHoldTransactions(limit, offset, walletDetails[0]?.id);
      if (incomingHolds.withError || incomingHolds?.body?.count === 0) {
        return [];
      }

      return incomingHolds?.body?.holdCreditTransactions;
    },
    []
  );

  const fetchholders = async () => {
    try {
      setIsLoading(true);
      const outgoingResponse = await fetchOutgoingTransations(20, 0); // api is not supporting pagination yet, so limit and offset values won't have any effect
      const outgoingMapping = mappingOnHold(
        outgoingResponse,
        'OUTGOING',
        AppStylesV2
      );

      const incomingResponse = await fetchIncomingTransations(20, 0);

      const incomingMapping = mappingIncoming(
        incomingResponse,
        'INCOMING',
        AppStylesV2
      );

      setOutgoingHolds(outgoingMapping);
      setIncomingHolds(incomingMapping);
      setIsLoading(false);
    } catch (e) {
      console.error('fetchholders ', e);
      setIsLoading(false);
    }
  };
  const navToHoldAmounts = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.HOLD_AMOUNTS);
  }, []);

  useEffect(() => {
    fetchholders().then();
  }, []);

  return {
    isLoading,
    outgoingHolds: outgoingHolds.slice(0, 3),
    incomingHolds: incomingHolds.slice(0, 3),
    navToHoldAmounts,
  };
};

export default useController;
