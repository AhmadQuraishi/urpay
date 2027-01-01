// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {useDispatch} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import CharityListItem from './charityListItem';
import DonationContainer from './components/DonationContainer';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';

export const CharityList = (props): React.Node => {
  const [charityList, setCharityList] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(true);
  const dispatch = useDispatch();

  React.useEffect(() => {
    getCharityList();
    dispatch(SetIsTabsShowing(false));
  }, []);

  const getCharityList = async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Donations.GetCharityList({});
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        return;
      }

      setCharityList(response.body.charitiesList);
      setSubmitting(false);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <DonationContainer
      {...getTestId('DonationContainer.1ec6a95d-c989-4a33-b336-e709d1b27f5b')}
      title={'Donations.Charities.Header'}
      subTitle={'Donations.Charities.Section'}>
      {submitting ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.3dc7f7c0-19bf-485a-a3f6-5865934d8a20'
          )}
        />
      ) : (
        <View {...getTestId('View.9ce76660-21e0-4ec8-9081-2dcf7c3ed2da')}>
          {charityList?.map((elm, index) => {
            return (
              <CharityListItem
                {...getTestId(
                  'CharityListItem.0e2ad5be-790e-4d1d-948d-d4bc87f03c64'
                )}
                index={index}
                charity={elm}
              />
            );
          })}
        </View>
      )}
    </DonationContainer>
  );
};

export default CharityList;
