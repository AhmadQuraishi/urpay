// @flow

import * as React from 'react';
import _ from 'lodash';
import moment from 'moment';
import {useSelector} from 'react-redux';
import {Util} from 'urpay/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getRatingFNList} from 'urpay/redux/redux.selectors';

type Props = {
  functionId: string,
};
export const RatingWrapper = (props: Props): React.Node => {
  const RatingFNList = useSelector(getRatingFNList);

  React.useEffect(() => {
    execute();
  }, []);

  const execute = async () => {
    const FNFounded = _.find(RatingFNList, {
      functionId: props.functionId,
    });

    if (FNFounded) {
      let savedDate = await AsyncStorage.getItem(
        Util.Constants.ASYNC_STORAGE_KEYS.RATING_LAST_APPEAR
      );

      if (savedDate) {
        savedDate = JSON.parse(savedDate);
        const m = moment(savedDate.dateTime);
        const today = moment().startOf('days');
        const days = Math.round((today - m) / 86400000);
        if (days < Number(FNFounded.duration)) {
          return;
        }
      }

      Util.Functions.RatingPopup().then(async (showing) => {
        if (showing === true) {
          await AsyncStorage.setItem(
            Util.Constants.ASYNC_STORAGE_KEYS.RATING_LAST_APPEAR,
            JSON.stringify({dateTime: new Date()})
          );
        }
      });
    }
  };
  return null;
};
