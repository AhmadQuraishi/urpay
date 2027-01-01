// @flow

import getTestId from 'urpay/utils/getTestId';
import { View } from 'react-native';
import TextInputField from '../../components/inputFields/TextInputField';
import { Button_Icon } from '../../components/Button.Icon';
import React from 'react';
import { useSelector } from 'react-redux';
import database from '@react-native-firebase/database';
import { getApp } from '@react-native-firebase/app';
import Env from '../../../env';
import { Util } from 'urpay/utils';
import API from '../../api';
import styles from './textBar.style';
import {
  getInternetConnectionStatus,
  getUserConsumerId,
  getUserConsumerName,
  getUserMobile,
  getUserShowName,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
type Props = {
  getSelectedContact: () => any,
  getChatId: () => string,
};
export const TextBar = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const [textMessage, setTextMessage] = React.useState('');
  const tierDetails = useSelector(getUserTierDetails);
  const userConsumerId = useSelector(getUserConsumerId);
  const userConsumerName = useSelector(getUserConsumerName);
  const showName = useSelector(getUserShowName);
  const mobile = useSelector(getUserMobile);
  const InternetConnectionStatus = useSelector(getInternetConnectionStatus);
  const mobileNumber = React.useRef(userConsumerId).current;
  const sendNotification = async (num = 1, meesage: string) => {
    const selectedContact = props.getSelectedContact();
    let fullName;
    if (
      showName &&
      (tierDetails.id === Util.Constants.TIERS_LIST.A) === false
    ) {
      const consumerName =
        selectedContact.preferedLanguage === 'en'
          ? userConsumerName.en
          : userConsumerName.ar;
      let nameArray = consumerName.split(' ');

      nameArray = nameArray[0] + ' ' + nameArray[nameArray.length - 1];
      fullName = nameArray;
    } else {
      fullName = mobile;
    }
    try {
      const messageResponse = await API.API_Calls.General.sendChatNotification({
        numberOfMessages: num,
        messageHeaderArabic: fullName,
        messageHeaderEnglish: fullName,
        receiverMobile: selectedContact.mobile,
        senderPartyId: userConsumerId,
        receiverName: selectedContact.name,
        senderName: fullName,
        messageContent: meesage,
        receiverPartyId: selectedContact.partyId,
        senderMobile: mobile,
      });
    } catch (e) {
      console.error('sendChatNotification', e);
    }
  };
  const sendMessage = async () => {
    //get the path to the message key to be able to update it in list of messages
    // for the sender and for the receiver.
    const selectedContact = props.getSelectedContact();
    const chatId = props.getChatId();
    if (!textMessage.length > 0) {
      return;
    }

    let newPath = 'messages' + '/' + chatId;
    let messageID = getApp()
      .database(Env.REALTIME_DATABASE)
      .ref(newPath)
      .push().key;

    let updates = {};
    let messageAnotherUser = {
      chatId: chatId,
      message: textMessage,
      time: database.ServerValue.TIMESTAMP,
      from: mobileNumber,
      to: selectedContact.partyId,
      readStatus: false,
    };
    let yourMessage = {
      lastMessage: textMessage,
      lastMessageTimeStamp: database.ServerValue.TIMESTAMP,
    };
    updates[
      'users/' +
        mobileNumber +
        '/' +
        'contacts' +
        '/' +
        selectedContact.partyId +
        '/lastMessage'
    ] = textMessage;
    updates[
      'users/' +
        mobileNumber +
        '/' +
        'contacts' +
        '/' +
        selectedContact.partyId +
        '/lastMessageTimeStamp'
    ] = database.ServerValue.TIMESTAMP;
    updates[
      'users/' +
        selectedContact.partyId +
        '/' +
        'contacts' +
        '/' +
        mobileNumber +
        '/lastMessageTimeStamp'
    ] = database.ServerValue.TIMESTAMP;
    updates[
      'users/' +
        selectedContact.partyId +
        '/' +
        'contacts' +
        '/' +
        mobileNumber +
        '/lastMessage'
    ] = textMessage;
    updates[
      'users/' +
        selectedContact.partyId +
        '/' +
        'contacts' +
        '/' +
        mobileNumber +
        '/sender'
    ] = mobileNumber;
    updates[
      'users/' +
        mobileNumber +
        '/' +
        'contacts' +
        '/' +
        selectedContact.partyId +
        '/sender'
    ] = mobileNumber;
    updates[
      'users/' +
        mobileNumber +
        '/' +
        'contacts' +
        '/' +
        selectedContact.partyId +
        '/status'
    ] = 'sent';

    updates['messages/' + chatId + '/' + messageID] = messageAnotherUser;
    await getApp()
      .database(Env.REALTIME_DATABASE)
      .ref()
      .update(updates, (error) => {
        if (error) {
          console.error('sendMessage', error);
          return;
        }
        setNewMessageRead(
          `${
            'users/' +
            selectedContact.partyId +
            '/' +
            'contacts' +
            '/' +
            mobileNumber +
            '/numberOfUnread'
          }`,
          textMessage
        );
      });
  };
  const returnChatId = (firstId, secondId) => {
    if (firstId < secondId) {
      return firstId + '-' + secondId;
    }
    return secondId + '-' + firstId;
  };
  const setNewMessageRead = async (messagePath, message) => {
    const reference = getApp().database(Env.REALTIME_DATABASE).ref(messagePath);
    let numberOfUnread1 = null;
    // Execute transaction
    setTextMessage('');
    reference.transaction(
      (currentRead) => {
        if (currentRead === null) {
          return 1;
        }

        return currentRead + 1;
      },
      (error, commited, data) => {
        let newData = typeof data.toJSON() === 'number' ? data.toJSON() : 1;

        sendNotification(newData, message);
      }
    );

    return;
  };
  return (
    <View
      {...getTestId('View.ca6c08ad-84ba-4dc3-96ea-4f6d8d3e35fc')}
      style={style.container}
    >
      <TextInputField
        {...getTestId('TextInputField.b8d9aef2-5eb1-432d-88f2-0f6abe99108b')}
        placeholder={'Type A Message'}
        inputFieldStyle={{ borderRadius: 25 }}
        style={style.textInput}
        multiline
        disabled={InternetConnectionStatus === 'disconnected' ? true : false}
        value={textMessage}
        onChange={(message) => setTextMessage(message)}
      />
      <Button_Icon
        disabled={InternetConnectionStatus === 'disconnected' ? true : false}
        style={[
          style.button,

          {
            opacity: InternetConnectionStatus === 'disconnected' ? 0.5 : 1,
          },
        ]}
        icon={'SendMessage'}
        color={AppStylesV2.content_inverted}
        size={30}
        onPress={sendMessage}
      />
    </View>
  );
};
