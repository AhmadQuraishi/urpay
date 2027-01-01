// @flow
import * as React from 'react';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';

type Props = {
  tair?: string,
};
export const TireEntitlement = (props: Props) => {
  const wallets = useSelector(getUserWallets);

  return <>{props.tair === wallets[0].tier ? null : props.children}</>;
};
