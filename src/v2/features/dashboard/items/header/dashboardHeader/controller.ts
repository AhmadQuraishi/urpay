import React, { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  getUserConsumerFirstName,
  getUserFirstNameAndLastNameBasedOnLang,
} from 'urpay/redux/redux.selectors';
import { Util } from 'src/util';
import languageUtil from 'urpay/utils/languageUtil';

interface IUseControllerProps {
  isRefresh: boolean;
}

interface IMokafaaResponse {
  data?: {
    balance: number;
    amount: number;
  };
}
interface mokafaaDetails {
  balance: number;
  amount: number;
}
const useController = ({ isRefresh }: IUseControllerProps) => {
  const [mokafaaPoints, setMokafaaPoints] = React.useState<mokafaaDetails>({
    amount: 0,
    balance: 0,
  });

  const fullUserName = useSelector(getUserFirstNameAndLastNameBasedOnLang);
  const firstName = useSelector(getUserConsumerFirstName);
  const firstNameTranslated = languageUtil.translate(firstName);

  const isMokafaaEntitled = useMemo(() => {
    return Util.Functions.IsItemEntitled(
      Util.Constants.ITEM_ENTITLEMENTS.MOKAFAA_POINTS
    ).entitled;
  }, []);

  const getMokafaData = useCallback(async () => {
    try {
      const response = (await Util.SharedProcess.GetMokafaaData(
        true
      )) as IMokafaaResponse;

      const points = response?.data;
      setMokafaaPoints({
        amount: points?.balance ?? 0,
        balance: points?.amount ?? 0,
      });
    } catch (e) {
      console.error('GetMokafaaData ', e);
    }
  }, []);

  useEffect(() => {
    if (isMokafaaEntitled) {
      getMokafaData();
    }
  }, [isRefresh, isMokafaaEntitled]);

  return {
    mokafaaPoints,
    fullUserName,
    isMokafaaEntitled,
    firstNameTranslated,
  };
};

export default useController;
