// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {Util} from 'urpay/utils';
import {SplitContacts} from './SplitContacts';
import FrequentContact from './frequentContact';
import {contactItemType} from './contactItem';

type Props = {
  contactList: [],
  onPress: () => {},
  containerStyle?: Object,
  type: 'frequent' | 'default',
  userNumberFirst?: boolean,
  search?: string,
  userDetails?: contactItemType,
};
export const ContactList = (props: Props) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkAuthorization();
  }, []);

  const checkAuthorization = async () => {
    try {
      setLoading(true);
      const isAuthorized = await Util.Functions.CheckContactsPermission(false);
      if (isAuthorized === false) {
        setTimeout(async () => {
          try {
            const isAuthorized =
              await Util.Functions.CheckContactsPermission(true);
            if (isAuthorized === true) {
              await Util.SharedProcess.GetContactsList();
            }
          } catch (error) {
            console.log(error);
          }
        }, 1000);
      }
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  return (
    <View {...getTestId('View.64fa13c1-ca90-4051-ad4f-0fc0412834ff')}>
      {props.type === 'frequent' ? (
        <FrequentContact
          {...getTestId('FrequentContact.2c33ca20-bc7c-469b-be1e-e2153c868191')}
          loading={loading}
          {...props}
        />
      ) : (
        <SplitContacts
          {...getTestId(
            'AlphabetContacts.ef26a1f5-0df7-4b15-a30c-d1ed0464b699'
          )}
          loading={loading}
          data={props.contactList}
          search={props?.search ?? undefined}
          {...props}
        />
      )}
    </View>
  );
};
