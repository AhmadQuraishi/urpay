//@flow
import * as React from 'react';
import {FlatList, TouchableOpacity, View} from 'react-native';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import * as _ from 'lodash';
import database from '@react-native-firebase/database';
import {Pages_URPayContacts} from '../../components/Pages.URPayContacts';
import {SliderModal} from '../../components/SliderModal';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {Chat_Item} from './item';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import Card from '../../components/Card';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {PrivateRoutes} from '../../routes/RoutesList';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {CircleIconView} from '../../components/CircleIconView';
import {GradientContainer} from '../../components/GradientContainer';
import {useFocusEffect} from '@react-navigation/native';

type Props = {
  navigation: any,
};
export const Chat = (props) => {
  const {navigation} = props;
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const [selectedContact, setSelectedContact] = React.useState(null);
  const contactsListRef = React.useRef();
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [users, setUsers] = React.useState(null);
  const [update, setUpdate] = React.useState(false);
  const allowedMobilesReg = new RegExp(
    '^\\+9665[0-9]{8}$|^9665[0-9]{8}$|^009665[0-9]{8}$|^05[0-9]{8}$',
  );
  const usersList = [];
  const reference = database().ref();
  useFocusEffect(
    React.useCallback(() => {
      allUserList();
      return () => {
        reference
          .child('users')
          .child(reduxState.UserDetails.mobile)
          .child('contacts')
          .off('value');
      };
    }, []),
  );
  const convertTime = (time) => {
    const momentDate = moment(time);
    return moment(momentDate).calendar(null, {
      lastDay: '[Yesterday]',
      sameDay: 'h:mm a',
      nextDay: '[Tomorrow]',
      lastWeek: '[Last] dddd',
      nextWeek: 'dddd',
      sameElse: 'DD-MM-YYYY',
    });
  };
  const allUserList = async () => {
    let contactList = [];
    return new Promise(async (resolve, reject) => {
      try {
        /* this should return the list of the contact that the user previously had a chat with
         *  */
        const yourMobileNumber = reduxState.UserDetails.mobile;

        reference
          .child('users')
          .child(yourMobileNumber)
          .child('contacts')
          .on('value', async function (snapshot) {
            contactList = [];

            setUpdate(true);
            let newList = snapshot.val();
            console.log('log t', newList);
            for (const element in newList) {
              const newUser = _.find(reduxState.ContactsList, function (o) {
                return o.mobile === element;
              });
              contactList.push({
                name: newUser === undefined ? element : newUser.fullName,
                img: newUser === undefined ? null : newUser.img,
                mobile: element,
                counter: newList[element].numbersOfUnread,
                status: newList[element].status,
                lastMessageTime: convertTime(
                  newList[element].lastMessageTimeStamp,
                ),
                sortingTime: newList[element].lastMessageTimeStamp,
                lastMessage: newList[element].lastMessage,
                sender: newList[element].sender,
                counter: newList[element].numberOfUnread,
              });
            }
            const sortedList = _.sortBy(contactList, (x) => {
              return x.sortingTime;
            }).reverse();
            Util.Functions.LayoutAnimation('easeInEaseOut');
            setUsers(sortedList);
            setUpdate(false);
          });
        resolve();
      } catch (e) {
        console.log(e);
        setUpdate(false);
        resolve();
      }
    });
  };

  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };
  const goBack = React.useCallback(() => {
    props.navigation.reset({
      index: 0,
      routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
    });
  }, []);

  const onNamePress = (item) => {
    props.navigation.navigate('Chat_Item', {selectedContact: item});
  };
  const closeContactPage = (contacts) => {
    if (contacts) {
      props.navigation.navigate('Chat_Item', {selectedContact: contacts});
    }
    contactsListRef.current.onClose();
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
        <TouchableOpacity
          style={[{position: 'absolute', right: 10, top: 30}]}
          hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
          onPress={addNewContactToggle}>
          <Icon
            name={'Plus'}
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
          fill={AppStyles.body_bg_color_4}
        />
        <View
          style={{
            backgroundColor: `rgba(${Util.Functions.HexToRgb(
              AppStyles.supporting_color_3,
            )},0.1)`,
            borderRadius: 30,
            width: 50,
            height: 50,
            justifyContent: 'center',
          }}>
          <Icon
            style={{alignSelf: 'center'}}
            name={'Chat'}
            fill={'#fff'}
            width={38}
            height={60}
          />
        </View>
      </View>
    );
  };
  const renderRow = ({item}) => {
    console.log('here is item', item.status);
    console.log(
      'heris the itm',
      item.sender == reduxState.UserDetails.mobile,
      item.sender,
    );
    return (
      <Card style={{marginBottom: 10}}>
        <TouchableOpacity onPress={onNamePress.bind(this, item)} style={{}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CircleIconView
                type={
                  item.img
                    ? 'img'
                    : allowedMobilesReg.test(item.name)
                    ? 'icon'
                    : 'text'
                }
                icon={
                  item.img
                    ? {name: item.img}
                    : allowedMobilesReg.test(item.name)
                    ? {name: 'Profile', color: '#fff'}
                    : {color: '#fff'}
                }
                size={40}
                bg={Util.Functions.GetNameBgColor(item.name)}
                label={item.name}
              />
              <View style={{marginLeft: 10}}>
                <Text size={6}>{item.name}</Text>

                <Text size={3}>{item.lastMessage}</Text>
              </View>
            </View>
            <View size={3} style={{alignItems: 'flex-end', height: '100%'}}>
              <Text>{item.lastMessageTime}</Text>

              {item?.status?.length !== 0 &&
              item.sender === reduxState.UserDetails.mobile ? (
                <View
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 5,
                  }}>
                  <Icon
                    name={item.status === 'sent' ? 'OneTick' : 'TwoTick'}
                    width={13}
                    height={13}
                    fill={AppStyles.base_color_5}
                  />
                </View>
              ) : item.counter === 0 ? (
                <View />
              ) : (
                <View
                  style={{
                    backgroundColor: AppStyles.primary_color_3,
                    height: 20,
                    width: 20,
                    borderRadius: 20 / 2,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 5,
                  }}>
                  <Text size={3} style={{color: AppStyles.base_color_10}}>
                    {item.counter}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </TouchableOpacity>
      </Card>
    );
  };

  return (
    <>
      <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_4}>
        <AppHeader
          withGradiant={true}
          headerText={'Chat'}
          leftIcon={{icon: 'Back', action: goBack}}
          rightIcon={[{icon: 'Plus', action: addNewContactToggle}]}
        />
        <View>
          {users === null ? (
            <View
              style={{
                alignItems: 'center',
                justifyContents: 'center',
                selfAlign: 'canter',
                height: '100%',
              }}>
              <ActivityIndicator coloe={AppStyles.primary_color_1} />
              <Text>Please Wait</Text>
            </View>
          ) : (
            <FlatList
              contentContainerStyle={{paddingTop: 15, paddingHorizontal: 15}}
              data={users}
              renderItem={renderRow}
              keyExtractor={(item) => item.name}
              extraData={update}
            />
          )}
        </View>
      </PageContainer>

      {isContactsOpen === true && (
        <SliderModal
          ref={contactsListRef}
          onClose={addNewContactToggle}
          isModal={true}
          closeOnClickOutside={false}
          heightSizes={[
            Util.Functions.GetDeviceDimensions().height -
              2 * AppStyles.page_padding,
          ]}
          selectedHeightIndex={1}>
          <Pages_URPayContacts
            txnType={'chat'}
            selectedContactsList={[]}
            close={closeContactPage}
          />
        </SliderModal>
      )}
    </>
  );
};
