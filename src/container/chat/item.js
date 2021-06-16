// @flow
import * as React from 'react';
import {
  View,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Animated,
  StatusBar,
} from 'react-native';
import {AppStyles} from '../../App.style';
import {Button_Icon} from '../../components/Button.Icon';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import _ from 'lodash';
import style from '../requests.bulkRequest/style';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import moment from 'moment';
import {Util} from '../../util';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';
import {GradientContainer} from '../../components/GradientContainer';
import {CircleIconView} from '../../components/CircleIconView';
import Text from '../../components/Text';
import TextInputField from '../../components/inputFields/TextInputField';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useFocusEffect} from '@react-navigation/native';

type Props = {
  selectedContact: string,
};

export const Chat_Item = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const mobileNumber = reduxState.UserDetails.mobile;
  const [textMessage, setTextMessage] = React.useState('');
  const [messageList, setMessageList] = React.useState([]);
  const [refresh, setRefresh] = React.useState(false);
  const [lastAddedChild, setLastAddedChild] = React.useState(null);
  const [isFetching, setIsFetching] = React.useState(false);
  let {height, width} = Dimensions.get('window');
  const dispatch = useDispatch();
  const flatList = React.useRef();
  const numberOfUnread = React.useRef(0);
  const isInitiate = React.useRef(false);
  const phone = props.route.params.selectedContact.mobile;
  const name = props.route.params.selectedContact.name;
  const reference = database().ref();

  // set the current user ref the another user that we want to message through a way
  // we can use ref(user phone number) for each user that start a conversation such as
  // firebase.database().ref(mobileNumber).child(anotherUserMobileNumber).on(set the value of the message)
  // this wi
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      initialList();
      clearUnRead();
      reference
        .child('messages')
        .orderByChild('chatId')
        .equalTo(returnChatId(phone, mobileNumber))
        .limitToLast(1)
        .on('child_added', (value) => {
          //this is when we add messages
          //this need to be change to the useState hooks
          // messageList.current = value.val();
          console.log('executed');
          if (isInitiate.current || messageList.length === 0) {
            setMessageList((messageList) => [...messageList, value.val()]);
            setNewMessageRead(value.val());
            clearUnRead();
            isInitiate.current = true;
          } else {
            isInitiate.current = true;
          }
        });
      return () => {
        console.log('this is executred now');
        reference
          .child('messages')
          .orderByChild('chatId')
          .equalTo(returnChatId(phone, mobileNumber))
          .limitToLast(1)
          .off('child_added');
      };
    }, []),
  );
  const clearUnRead = async () => {
    console.log('doing ');
    const reference = database().ref(
      `users/${reduxState.UserDetails.mobile}/contacts/${phone}/numberOfUnread`,
    );

    // Execute transaction
    return reference.transaction((currentRead) => {
      console.log('here is the current Read', currentRead);
      return 0;
    });
  };
  const setNewMessageRead = async (messagePath) => {
    console.log('setNewMessageRead', messagePath);
    const reference = database().ref(messagePath);

    // Execute transaction
    return reference.transaction((currentRead) => {
      console.log('here is the current Read', currentRead);
      if (currentRead === null) {
        return 1;
      }
      return currentRead + 1;
    });
  };

  const initialList = async () => {
    let newList = [];
    reference
      .child('messages')
      .orderByChild('chatId')
      .equalTo(returnChatId(phone, mobileNumber))
      .once('value')
      .then((value) => {
        const sortedList = _.sortBy(Object.values(value.val()), (x) => {
          return x.time;
        });
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setMessageList(sortedList);
      });
  };
  const onRefresh = async () => {
    setRefresh(true);
    let newList = [];
    console.log('here is your last Child', lastAddedChild);
    let list = await reference
      .endBefore(lastAddedChild)
      .once('value')
      .then((snapshot) => {
        newList = snapshot.val();
      });
    console.log('here we are', Object.values(newList));
    // setMessageList((messages)=>([...Object.values(newList),...messages]))
    setRefresh(false);
    clearUnRead();
  };

  const goBack = React.useCallback(() => {
    return props.navigation.reset({index: 0, routes: [{name: 'Chat'}]});
  }, []);
  // sending message to the other user including saving it to the database
  const returnChatId = (firstId, secondId) => {
    if (firstId < secondId) {
      return firstId + secondId;
    }
    return secondId + firstId;
  };

  const sendMessage = async () => {
    //get the path to the message key to be able to update it in list of messages
    // for the sender and for the receiver.
    if (!textMessage.length > 0) {
      return;
    }
    let messageID = database().ref('messages').push().key;
    let updates = {};
    let messageAnotherUser = {
      chatId: returnChatId(mobileNumber, phone),
      message: textMessage,
      time: database.ServerValue.TIMESTAMP,
      from: mobileNumber,
      to: phone,
      readStatus: false,
    };
    let yourMessage = {
      lastMessage: textMessage,
      lastMessageTimeStamp: database.ServerValue.TIMESTAMP,
    };

    updates[
      'users/' + mobileNumber + '/' + 'contacts' + '/' + phone + '/lastMessage'
    ] = textMessage;
    updates[
      'users/' +
        mobileNumber +
        '/' +
        'contacts' +
        '/' +
        phone +
        '/lastMessageTimeStamp'
    ] = database.ServerValue.TIMESTAMP;
    updates[
      'users/' +
        phone +
        '/' +
        'contacts' +
        '/' +
        mobileNumber +
        '/lastMessageTimeStamp'
    ] = database.ServerValue.TIMESTAMP;
    updates[
      'users/' + phone + '/' + 'contacts' + '/' + mobileNumber + '/lastMessage'
    ] = textMessage;
    updates[
      'users/' + phone + '/' + 'contacts' + '/' + mobileNumber + '/sender'
    ] = mobileNumber;
    updates[
      'users/' + mobileNumber + '/' + 'contacts' + '/' + phone + '/sender'
    ] = mobileNumber;
    updates[
      'users/' + mobileNumber + '/' + 'contacts' + '/' + phone + '/status'
    ] = 'sent';

    updates['messages/' + messageID] = messageAnotherUser;
    database()
      .ref()
      .update(updates, (error) => {
        if (error) {
          return;
        }
        setNewMessageRead(
          `${
            'users/' +
            phone +
            '/' +
            'contacts' +
            '/' +
            mobileNumber +
            '/numberOfUnread'
          }`,
        );
      });
    setTextMessage('');
  };

  const checkTime = (firstDate, secondDate) => {
    const momentFirstDate = moment(firstDate);
    const momentSecondDate = moment(secondDate);
    if (convertDate(momentFirstDate) !== convertDate(momentSecondDate)) {
      return true;
    }

    return false;
  };

  const convertDate = (time) => {
    const momentDate = moment(time);
    return moment(momentDate).calendar(null, {
      lastDay: '[Yesterday]',
      sameDay: '[Today]',
      nextDay: '[Tomorrow]',
      lastWeek: 'DD-MM-YYYY',
      nextWeek: 'DD-MM-YYYY',
      sameElse: 'DD-MM-YYYY',
    });
  };
  const convertTime = (time) => {
    const momentDate = moment(time);
    return momentDate.format('hh:mm');
  };
  const renderRow = ({item, index}) => {
    return (
      <View>
        {(index === 0 || checkTime(item.time, messageList[index - 1].time)) && (
          <View
            style={{
              flex: 0,
              width: 100,
              height: 30,
              alignSelf: 'center',
              justifyContent: 'center',
              marginVertical: 20,
              paddingTop: 3,
              paddingBottom: 3,
              borderRadius: 25,
            }}>
            <View
              style={{
                borderRadius: 25,
                backgroundColor: AppStyles.base_color_1,
                opacity: 0.2,
                position: 'absolute',
                width: '100%',
                height: '100%',
              }}
            />
            <Text
              size={2}
              style={{color: AppStyles.base_color_10, textAlign: 'center'}}>
              {convertDate(item.time)}
            </Text>
          </View>
        )}
        <View
          style={{
            elevation: 0,
            maxWidth: '80%',
            minWidth: 100,
            flexBasis: 0.5,
            alignSelf: item.from === mobileNumber ? 'flex-end' : 'flex-start',
            backgroundColor: item.from === mobileNumber ? '#dfe7f8' : '#fff',
            borderRadius: 15,
            borderTopLeftRadius: item.from === mobileNumber ? 15 : 0,
            borderTopRightRadius: item.from === mobileNumber ? 0 : 15,
            marginBottom:
              messageList.length - 1 !== index &&
              messageList[index + 1].from !== item.from
                ? 12
                : 8,

            paddingTop: 5,
            paddingBottom: 20,
          }}>
          <View>
            <Text
              size={4.5}
              style={{
                color: AppStyles.base_color_1,
                padding: 7,
              }}>
              {item.message}
            </Text>
          </View>
          {item.from !== mobileNumber && (
            <View style={{position: 'absolute', top: -20, left: 10}} />
          )}
          <View
            style={{
              padding: 3,
              position: 'absolute',
              right: 5,
              bottom: 0,
              alignItems: 'center',
              flexDirection: 'row',
            }}>
            <Text
              size={1}
              style={{marginRight: 5, color: AppStyles.base_color_5}}>
              {convertTime(item.time)}
            </Text>
            {item.from === mobileNumber && (
              <Icon
                name={item.readStatus ? 'TwoTick' : 'OneTick'}
                width={13}
                height={13}
                fill={AppStyles.base_color_5}
              />
            )}
          </View>
        </View>
      </View>
    );
  };

  const chatHeader = () => {
    return (
      <View
        colors={AppStyles.gradiant_color_1}
        style={{
          backgroundColor: '#eff4f9',
          justifyContents: 'center',
          alignItems: 'center',
          paddingTop: 20,
          paddingBottom: 10,
        }}>
        <View />
        <GradientContainer
          colors={AppStyles.gradiant_color_1}
          style={{
            position: 'absolute',
            width: '100%',
            top: 0,
            zIndex: -1,
            height: 80,
          }}
        />
        <TouchableOpacity
          style={[{position: 'absolute', left: 10, top: 30}]}
          hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
          onPress={goBack}>
          <Icon
            name={'Back'}
            width={20}
            height={20}
            fill={AppStyles.base_color_10}
          />
        </TouchableOpacity>

        <Icon
          style={{position: 'absolute', top: 11, opacity: 0.3}}
          name={'TopupCurve'}
          width={200}
          height={70}
          fill={'#fff'}
        />
        <CircleIconView
          type={props.route.params.selectedContact.img ? 'img' : 'text'}
          icon={
            props.route.params.selectedContact.img
              ? {name: props.route.params.selectedContact.img}
              : {color: '#fff'}
          }
          size={50}
          bg={Util.Functions.GetNameBgColor(
            props.route.params.selectedContact.name,
          )}
          label={props.route.params.selectedContact.name}
        />

        <Text style={{marginTop: 10}} weight={'bold'} size={5}>
          {props.route.params.selectedContact.name}
        </Text>
      </View>
    );
  };
  return (
    <View style={{flex: 1}} withPadding={false} bgColor={'transparent'}>
      <AppHeader
        withGradiant={true}
        headerText={props.route.params.selectedContact.name}
        leftIcon={{icon: 'Back', action: goBack}}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={20}
        style={{
          flex: 1,
          backgroundColor: '#eff4f9',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <FlatList
          refreshing={refresh}
          onRefresh={onRefresh}
          style={{width: '100%'}}
          data={messageList}
          contentContainerStyle={{
            paddingTop: 30,
            paddingHorizontal: 10,
            paddingBottom: 10,
            width: '100%',
          }}
          renderItem={renderRow}
          keyExtractor={(item, index) => index.toString()}
          ref={flatList}
          onContentSizeChange={() => {
            flatList.current.scrollToEnd({animated: true});
          }}
        />

        <View
          style={{
            backgroundColor: 'transparent',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 15,
            paddingVertical: 10,
          }}>
          <TextInputField
            style={{
              flex: 1,
              marginBottom: 7,
              borderRadius: 10,
              color: '#000000',
              backgroundColor: '#fff',
            }}
            value={textMessage}
            placeholder="Write a message"
            onChange={(textMessage) => setTextMessage(textMessage)}
          />
          <TouchableOpacity
            onPress={'sendMessage'}
            style={{paddingBottom: 10, marginLeft: 5}}>
            <Button_Icon
              style={{
                backgroundColor: AppStyles.primary_color_3,
                height: 45,
                width: 45,
                borderRadius: 45 / 2,
                alignItems: 'center',
                justifyContent: 'center',
              }}
              icon={'SendMessage'}
              color={AppStyles.base_color_10}
              size={30}
              onPress={sendMessage}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
