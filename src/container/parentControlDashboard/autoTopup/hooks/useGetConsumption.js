//@flow

import * as React from 'react';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';

import {useCallback, useState} from 'react';
import {
  getUserOutgoingMonthlyLimit,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import _ from 'lodash';
import {useFocusEffect} from '@react-navigation/core';
import {useLimitConsumption} from '../../../../hooks/useLimitConsumption';

type ReturnType = {
  limit: {percent: number, remainingLimit: null | number, total: number},
  consumptionLoading: boolean,
};

export const useGetConsumption = (): ReturnType => {
  const outgoingMonthlyLimit = useSelector(getUserOutgoingMonthlyLimit);
  const userWallets = useSelector(getUserWallets);

  const dispatch = useDispatch();
  const {limit, getConsumption, consumptionLoading} = useLimitConsumption();

  useFocusEffect(
    useCallback(() => {
      getConsumption(userWallets[0].id, 'OUTGOING').then();
    }, [userWallets[0].id])
  );

  return {limit, consumptionLoading};
};
