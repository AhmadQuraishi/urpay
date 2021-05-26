// @flow
import * as React from 'react';
import {
  View,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  KeyboardAvoidingView,
} from 'react-native';
import {AppStyles} from '../../App.style';
import {Button_Icon} from '../../components/Button.Icon';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import style from '../requests.bulkRequest/style';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import moment from 'moment';
import {Util} from '../../util';
import database from '@react-native-firebase/database';

type Props = {
  selectedContact: string,
};

export const Chat_Item = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const mobileNumber = reduxState.UserDetails.mobile;
  const [textMessage, setTextMessage] = React.useState('');
  const [messageList, setMessageList] = React.useState([]);
  const [isFetching, setIsFetching] = React.useState(false);
  const dispatch = useDispatch();
  const flatList = React.useRef();
  const phone = props.route.params.selectedContact['mobile'];
  const name = props.route.params.selectedContact['name'];
  const reference = database()
    .ref('messages')
    .child(mobileNumber) //this is the current user phone
    .child(phone);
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
  const goBack = React.useCallback(() => {
    return props.navigation.reset({index: 0, routes: [{name: 'Chat'}]});
  }, []);
  let {height, width} = Dimensions.get('window');
  React.useEffect(() => {
    reference.on('value', function (snapshot) {
      snapshot.forEach(function (child) {
        child.ref.update({
          readStatus: true,
        });
      });
    });
    reference.on('child_added', (value) => {
      //this is when we add messages
      //this need to be change to the useState hooks
      // messageList.current = value.val();
      setMessageList((messageList) => [...messageList, value.val()]);
      if (flatList !== null) {
        flatList.current.scrollToEnd();
      }
    });
  }, []);
  const onRefresh = () => {
    reference.on('child_added', (value) => {
      //this is when we add messages
      //this need to be change to the useState hooks
      // messageList.current = value.val();
      setMessageList((messageList) => [...messageList, value.val()]);
      setIsFetching(false);

      // flatList.current.scrollToEnd()
    });
  };
  // sending message to the other user including saving it to the database
  const sendMessage = async () => {
    //get the path to the message key to be able to update it in list of messages
    // for the sender and for the receiver.
    if (textMessage.length > 0) {
      let messageID = database()
        .ref('messages')
        .child(mobileNumber) //this is the current user phone
        .child(phone) //this is the person you chat with
        .push().key;
      let updates = {};
      let updatesAnotherUser = {};
      let messageAnotherUser = {
        message: textMessage,
        time: database.ServerValue.TIMESTAMP,
        from: mobileNumber,
        readStatus: false,
      };
      let yourMessage = {
        message: textMessage,
        time: database.ServerValue.TIMESTAMP,
        from: mobileNumber,
        readStatus: true,
      };
      updates[
        'messages/' + mobileNumber + '/' + phone + '/' + messageID
      ] = yourMessage;
      updatesAnotherUser[
        'messages/' + phone + '/' + mobileNumber + '/' + messageID
      ] = messageAnotherUser;
      database().ref().update(updates);
      database().ref().update(updatesAnotherUser);
      setTextMessage('');
    }
  };
  const convertTime = (time) => {
    const momentDate = moment(time);
    return moment(momentDate).calendar(null, {
      lastDay: '[Yesterday]',
      sameDay: 'h:mm a',
      nextDay: '[Tomorrow]',
      lastWeek: '[last] dddd',
      nextWeek: 'dddd',
      sameElse: 'DD-MM-YYYY',
    });
  };

  const renderRow = ({item}) => {
    return (
      <Card
        style={{
          flexDirection: 'row',
          width:
            Util.Functions.GetDeviceDimensions().width -
            3 * AppStyles.page_padding,
          justifyContent: 'space-between',
          alignSelf: 'center',
          backgroundColor: item.from === mobileNumber ? '#fff' : '#006fa3',
          borderRadius: 15,
          borderTopLeftRadius: item.from === mobileNumber ? 15 : 0,
          borderTopRightRadius: item.from === mobileNumber ? 0 : 15,
          marginBottom: 30,
          elevation: 3,
          paddingTop: 15,
        }}>
        <Text
          style={{
            color:
              item.from === mobileNumber
                ? AppStyles.base_color_4
                : AppStyles.base_color_10,
            padding: 7,
            fontSize: 16,
          }}>
          {item.message}
        </Text>
        <View style={{position: 'absolute', top: 10, left: 10}}>
          {item.from === mobileNumber ? null : props.selectedContact?.img ? (
            <Image
              source={{uri: props.selectedContact.img}}
              style={[
                {
                  backgroundColor: 'white',
                  width: 35,
                  height: 35,
                  borderRadius: 35 / 2,
                },
              ]}
            />
          ) : (
            <View
              style={[
                {
                  marginTop: -27,
                  backgroundColor: AppStyles.base_color_9,
                  width: 35,
                  height: 35,
                  borderRadius: 35 / 2,
                  marginRight: 10,
                  borderWidth: 1,
                  borderColor: AppStyles.primary_color_1,
                },
              ]}>
              <Icon
                name={'Profile'}
                fill={AppStyles.primary_color_1}
                style={{marginTop: 2}}
              />
            </View>
          )}
        </View>
        <Text
          style={{
            color:
              item.from === mobileNumber
                ? AppStyles.base_color_4
                : AppStyles.base_color_10,
            padding: 3,
            fontSize: 12,
            position: 'absolute',
            right: 5,
            bottom: 5,
          }}>
          {convertTime(item.time)}
        </Text>
      </Card>
    );
  };

  return (
    <PageContainer withPadding={false} bgColor={'transparent'}>
      <AppHeader headerText={name} leftIcon={{icon: 'Back', action: goBack}} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={-50}
        style={{
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#F5FCFF',
        }}>
        <SafeAreaView>
          <FlatList
            contentContainerStyle={{
              paddingTop: 30,
              paddingHorizontal: 30,
              paddingBottom: 70,
            }}
            data={messageList}
            renderItem={renderRow}
            keyExtractor={(item, index) => index.toString()}
            ref={flatList}
            // onRefresh={onRefresh}
            // refreshing={isFetching}
          />

          <View
            style={{
              backgroundColor: 'transparent',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginHorizontal: 5,
              bottom: 80,
              // marginVertical:-20,
            }}>
            <TextInput
              style={{
                padding: 10,
                borderWidth: 2,
                borderColor: '#cccc',
                width: '80%',
                marginBottom: 7,
                borderRadius: 10,
                color: '#000000',
                backgroundColor: '#fff',
              }}
              value={textMessage}
              placeholder="Write a message"
              onChangeText={(textMessage) => setTextMessage(textMessage)}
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
        </SafeAreaView>
      </KeyboardAvoidingView>
    </PageContainer>
  );
};
