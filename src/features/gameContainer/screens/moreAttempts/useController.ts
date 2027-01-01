import {useEffect, useRef, useState} from 'react';
import {Util} from 'urpay/utils/index';
import Config from '../../utils/config';
const useController = () => {
  const [moreAttempts, setMoreAttemps] = useState([]);

  const topupModelRef = useRef();
  const requestMoneyRef = useRef();

  const initializeState = async () => {
    const moreLives = Config.getInstance()
      .getMoreLives()
      .filter((service) => {
        return Util.Functions.IsItemEntitled(service.pageKey).entitled;
      });
    setMoreAttemps(moreLives);
  };

  useEffect(() => {
    initializeState();
  }, []);

  return {moreAttempts, topupModelRef, requestMoneyRef};
};

export default useController;
