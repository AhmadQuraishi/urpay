import {useCallback, useEffect, useState} from 'react';
import {outgoingHoldBalance} from 'src/v2/features/walletDetails/apis';
import {OutgoingSummaryResponseBody} from 'src/v2/features/walletDetails/apis/types';

const useController = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [outgoingDetails, setOutgoingDetails] = useState<
    OutgoingSummaryResponseBody | undefined
  >();

  const fetcOutgoingDetails = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await outgoingHoldBalance();

      if (!response.withError) {
        setOutgoingDetails(response.body);
      }
    } catch (error) {
      console.error('Failed to fetch outgoing details', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetcOutgoingDetails().then();
  }, []);

  return {
    isLoading,
    outgoingDetails,
  };
};

export default useController;
