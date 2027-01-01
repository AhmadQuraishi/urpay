//@flow

import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import useCartButton from 'src/features/marketplace/hooks/useCartButton';
import {initialPlaceHolders} from 'src/features/marketplace/digital/util';
import API from 'urpay/api';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';

const useController = (status) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalCount, setTotalCount] = React.useState(
    initialPlaceHolders.length + 1 //+1 to make the getOrders API run at least once in the start to fetch the actual data
  );
  const [loadingOrders, setLoadingOrders] = React.useState(false);
  const [ordersList, setOrdersList] = React.useState(initialPlaceHolders);
  const cartButton = useCartButton();

  React.useEffect(() => {
    getOrders();
  }, []);

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  const getOrders = useCallback(async () => {
    if (loadingOrders || ordersList.length >= totalCount) {
      return;
    }
    setLoadingOrders(true);
    const pastOrdersDt = await API.API_Calls.Store.getDMPOrderHistory({
      pageSize: 10,
      currentPage: currentPage,
      ...(status && {status}),
    });
    if (pastOrdersDt.withError === true) {
      dispatch(SetToast(API.getErrorMessage(pastOrdersDt.errorCode), 'danger'));
      return;
    }
    setOrdersList((prevState) =>
      currentPage === 1
        ? pastOrdersDt.body.items
        : [...prevState, ...pastOrdersDt.body.items]
    );
    setTotalCount(pastOrdersDt.body.total_count);
    setLoadingOrders(false);
    setCurrentPage(currentPage + 1);
  }, [loadingOrders, ordersList, totalCount, currentPage]);

  return {
    t,
    cartButton,
    ordersList,
    getOrders,
  };
};
export default useController;
