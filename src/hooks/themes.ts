// @flow
import React, {useMemo} from 'react';

import {useSelector} from 'react-redux';
import type {ReducerTypes} from 'urpay/redux/types';

export const useCustomThemeStyle = (createStyle: Function) => {
  const theme = useCustomTheme();

  return useMemo(() => createStyle(theme), [theme]);
};

export const useCustomTheme = () => {
  return useSelector((state: ReducerTypes) => state.Theme);
};
