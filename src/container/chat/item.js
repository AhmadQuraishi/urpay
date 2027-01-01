// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  View,
  FlatList,
  KeyboardAvoidingView,
  LayoutAnimation,
  Platform,
} from 'react-native';
import { ActivityIndicator } from '../../components/ActivityIndicator';
import { useDispatch, useSelector } from 'react-redux';
import _ from 'lodash';
import { SetIsTabsShowing } from 'urpay/redux/redux.actions';
import PageContainer from '../../components/PageContainer';
import { AppHeader } from '../../components/AppHeader';
import { getApp } from '@react-native-firebase/app';
import { useFocusEffect } from '@react-navigation/native';
import API from '../../api';
import { useTranslation } from 'react-i18next';
import Env from '../../../env';
import { SetToast } from 'urpay/redux/redux.actions';
import { ChatMessage } from './chatMessage';
import { style } from './item.style';
import { TextBar } from './textBar';
import moment from 'moment';
import {
  getOptimizedContacts,
  getUserConsumerId,
} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';
type Props = {
  selectedContact: any,
};

export const Chat_Item = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const userConsumerId = useSelector(getUserConsumerId);
  const OptimizedContacts = useSelector(getOptimizedContacts);
  const mobileNumber = userConsumerId;
  const [loadingTop, setLoadingTop] = React.useState();
  const [messageList, setMessageList] = React.useState([]);
  const dispatch = useDispatch();
  const selectedContact = React.useRef(props.route.params.selectedContact);
  const flatList = React.useRef();
  const isInitiate = React.useRef(false);
  const newChat = React.useRef(true);
  const chatId = React.useRef(null);
  const reference = getApp().database(Env.REALTIME_DATABASE).ref();
  const { t, i18n } = useTranslation();
  const noOlderMessages = React.useRef(false);
  const previousItemDate = React.useRef();
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      onChatOpen();

      return () => {
        if (chatId.current !== null) {
          reference
            .child('messages')
            .child(chatId.current)
            .limitToLast(1)
            .off('child_added');
        }
      };
    }, [])
  );
  const clearUnRead = () => {
    // do not set it if new chat
    if (newChat.current) {
      return;
    }

    const reference = getApp()
      .database(Env.REALTIME_DATABASE)
      .ref(
        `users/${mobileNumber}/contacts/${selectedContact.current.partyId}/numberOfUnread`
      );

    // Execute transaction
    return reference.transaction((currentRead) => {
      return 0;
    });
  };
  const setAnimation = () => {
    LayoutAnimation.configureNext({
      duration: 200,
      update: {
        type: LayoutAnimation.Types.easeIn,
        springDamping: 0.1,
      },
    });
    LayoutAnimation.configureNext({
      duration: 150,
      create: {
        type: LayoutAnimation.Types.easeIn,
        property: LayoutAnimation.Properties.scaleX,
        springDamping: 0.1,
      },
    });
  };
  const setUserStatus = (status: 'online' | 'offline') => {
    let updateStatus = {};
    updateStatus['users/' + userConsumerId + '/' + 'status'] = status;
    reference.update(updateStatus, (error) => {
      if (error) {
        return;
      }
    });
  };
  const onChatOpen = async () => {
    try {
      await getApp()
        .database(Env.REALTIME_DATABASE)
        .goOnline()
        .done(
          () => setUserStatus('online'),
          (error) => console.error('onChatOpen', error)
        );
    } catch (e) {
      console.error('onChatOpen', e);
    }
    try {
      const user =
        props.route.params.selectedContact.partyId !== undefined
          ? props.route.params.selectedContact
          : await getFromNotificationContactItem();
      chatId.current = returnChatId(userConsumerId, user.partyId);

      selectedContact.current = user;
      await initialList(user.partyId);
      clearUnRead();
      await userOnlineChecker();
      await liveUpdate(user.partyId);
    } catch (e) {}
  };
  const liveUpdate = async () => {
    reference
      .child('messages')
      .child(chatId.current)
      .limitToLast(1)
      .on('child_added', (value) => {
        if (isInitiate.current === true) {
          setAnimation();
          setMessageList((messageList) => [
            ...messageList,
            { ...value.val(), key: value.key },
          ]);
          clearUnRead();
        } else {
          isInitiate.current = true;
        }
      });
  };

  const userOnlineChecker = () => {
    reference
      .child('users')
      .child(selectedContact.current.partyId)
      .child('status')
      .on('value', (value) => {});
  };

  const initialList = async (partyId) => {
    let newList = [];
    await reference
      .child('messages')
      .child(chatId.current)
      .orderByChild('time')
      .limitToLast(10)
      .once(
        'value',
        (value) => {
          if (value.val() === null) {
            // no chats have been added to the conversation so  ".on" should detect any new Messages
            isInitiate.current = true;
            return;
          }

          let keys = Object.keys(value.val());
          let thevalues = Object.values(value.val());
          thevalues = thevalues.map((element, index) => {
            return { ...element, key: keys[index] };
          });
          let sortedList = _.sortBy(thevalues, (x) => {
            return x.time;
          });

          // sortedList.pop();
          if (sortedList.length !== 0) {
            newChat.current = false;
          }
          setMessageList(sortedList);
          clearUnRead();
        },
        (e) => console.error('initialList', e)
      );
  };
  const onRefresh = async () => {
    let newList = [];
    if (noOlderMessages.current === true) {
      return;
    }
    setLoadingTop(true);
    let list = await reference
      .child('messages')
      .child(chatId.current)
      .orderByChild('time')
      .endAt(messageList[0].time)
      .limitToLast(10)
      .once(
        'value',
        (snapshot) => {
          if (snapshot.val() === null) {
            noOlderMessages.current = true;
            setLoadingTop(false);
            return;
          }

          let keys = Object.keys(snapshot.val());
          let thevalues = Object.values(snapshot.val());
          thevalues = thevalues.map((element, index) => {
            return { ...element, key: keys[index] };
          });

          newList = _.sortBy(thevalues, (x) => {
            return x.time;
          });

          const isInpreviousMessages = messageList.find(
            (element) => element.key === newList[0].key
          );
          if (isInpreviousMessages !== undefined) {
            noOlderMessages.current = true;
            setLoadingTop(false);
            return;
          } else {
            newList.pop();
            setMessageList((messages) => [...newList, ...messages]);
            setLoadingTop(false);
            clearUnRead();
          }
        },
        (e) => {
          console.error(e);
        }
      );
  };

  const goBack = React.useCallback(() => {
    return props.navigation.goBack();
  }, []);
  // sending message to the other user including saving it to the database
  const returnChatId = (firstId, secondId) => {
    if (firstId < secondId) {
      return firstId + '-' + secondId;
    }
    return secondId + '-' + firstId;
  };
  const getFromNotificationContactItem = async () => {
    try {
      const response = await API.API_Calls.Authentication.partyIdsByMobile({
        mobileNumber: props.route.params.selectedContact.mobile,
      });
      const otherUserInfo =
        await API.API_Calls.General.getConsumersChatProfiles({
          idList: `${response.body.partyId}`,
        });
      if (otherUserInfo.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }

      const nameFromContact =
        OptimizedContacts !== undefined
          ? OptimizedContacts[props.route.params.selectedContact.mobile]
          : undefined;
      let name;
      if (nameFromContact !== undefined) {
        name = nameFromContact.fullName;
      } else if (nameFromContact.englishName.includes('*')) {
        name = nameFromContact.mobile;
      } else {
        const fullName =
          i18n.language === 'en'
            ? otherUserInfo.body.getConsumersChatprofilesAPIResponse[0]
                .englishName
            : otherUserInfo.body.getConsumersChatprofilesAPIResponse[0]
                .arabicName;
        let nameArray = fullName.split(' ');

        nameArray = nameArray[0] + ' ' + nameArray[nameArray.length - 1];
        name = nameArray;
      }

      let newItem = {
        name: name,
        img: otherUserInfo.body.getConsumersChatprofilesAPIResponse[0].logoUrl,
        mobile:
          otherUserInfo.body.getConsumersChatprofilesAPIResponse[0].mobile,
        partyId: otherUserInfo.body.getConsumersChatprofilesAPIResponse[0].id,
      };
      return newItem;
    } catch (e) {
      console.error(e);
    }
  };

  const ChatHeader = () => {
    return (
      <View
        {...getTestId('View.7f07521a-b274-43fa-b28e-16648b72f13f')}
        style={{ padding: AppStylesV2.page_padding, justifyContent: 'center' }}
      >
        {loadingTop ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.feb65d10-7311-4c4d-928e-92a52513bf07'
            )}
          />
        ) : null}
      </View>
    );
  };
  const getUserDetails = () => {
    return selectedContact.current;
  };
  const getChatId = () => {
    return chatId.current;
  };
  const chatMessageRander = ({ item, index }) => {
    return (
      <ChatMessage
        {...getTestId('ChatMessage.f6261abe-81ed-48dc-9ea3-b7202a46e1e9')}
        item={{
          ...item,
          previousItem:
            index === 0
              ? { time: moment().add(1, 'day').toDate() }
              : messageList[index - 1],
        }}
        index={index}
      />
    );

    previousItemDate.current = item.time;
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.f281d311-ce4f-4a54-8d74-9c6b294d91d2')}
      withPadding={false}
      withBottomPadding={false}
    >
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.9c8bfb0b-e6b9-43a5-b0bc-1090cce99bc2'
        )}
        style={{ flex: 1 }}
        keyboardVerticalOffset={20}
        behavior={Platform ? 'padding' : 'height'}
      >
        <AppHeader
          icon={'Profile'}
          leftIcon={{ icon: 'Back', action: goBack }}
          headerText={props?.route?.params?.selectedContact?.name}
          showHeaderTextAsTitle={true}
        />
        <View
          {...getTestId('View.c3a8fbc5-7029-4e92-85dd-8da9ac94da37')}
          style={{ flex: 1, justifyContent: 'space-between' }}
        >
          <FlatList
            {...getTestId('FlatList.28afc098-df80-403d-b6ac-19c57bac4035')}
            inverted={true}
            style={{ width: '100%', marginBottom: 3 }}
            data={messageList}
            contentContainerStyle={style.listContainer}
            ListHeaderComponent={<ChatHeader />}
            onEndReached={onRefresh}
            renderItem={chatMessageRander}
            onEndReachedThreshold={0.1}
            extraDarta={loadingTop}
            keyExtractor={(item, index) => index.toString()}
            ref={flatList}
          />
          <TextBar
            {...getTestId('TextBar.a746d1a4-b2ea-4303-985b-5ac547f9fdc1')}
            getChatId={getChatId}
            getSelectedContact={getUserDetails}
          />
        </View>
      </KeyboardAvoidingView>
    </PageContainer>
  );
};
