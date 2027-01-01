//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { AppState, FlatList, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import * as _ from 'lodash';
import { getApp } from '@react-native-firebase/app';
import { Util } from 'urpay/utils';
import PageContainer from '../../components/PageContainer';
import { AppHeader } from '../../components/AppHeader';
import Card from '../../components/Card';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import { ActivityIndicator } from '../../components/ActivityIndicator';
import { CircleIconView } from '../../components/CircleIconView';
import { useFocusEffect } from '@react-navigation/native';
import { SliderModalV2 } from '../../components/SliderModalV2/sliderModalV2';
import { ChatContacts } from './chatContacts';
import auth from '@react-native-firebase/auth';
import API from '../../api';
import ENV from '../../../env';
import { useNavigation } from '@react-navigation/core';
import styles from './style';
import {
  getFirebaseToken,
  getOptimizedContacts,
  getUserConsumerId,
} from 'urpay/redux/redux.selectors';
import languageUtil from 'urpay/utils/languageUtil';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  navigation: any,
};
export const Chat = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const { t, i18n } = useTranslation();
  const userConsumerId = useSelector(getUserConsumerId);
  const firebaseToken = useSelector(getFirebaseToken);
  const OptimizedContacts = useSelector(getOptimizedContacts);
  const modalRef = React.useRef();
  const initialized = React.useRef(false);
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [users, setUsers] = React.useState(null);
  const appState = React.useRef();
  const [update, setUpdate] = React.useState(false);
  const navigation = useNavigation();
  const allowedMobilesReg = new RegExp(
    '^\\+9665[0-9]{8}$|^9665[0-9]{8}$|^009665[0-9]{8}$|^05[0-9]{8}$'
  );
  const usrseRef = React.useRef(null);
  const usersList = [];
  const reference = getApp().database(ENV.REALTIME_DATABASE).ref();
  reference
    .child('users')
    .child(userConsumerId)
    .onDisconnect()
    .update({ status: 'offline' });
  useFocusEffect(
    React.useCallback(() => {
      if (firebaseToken) {
        allUserList();
      }
      const appStateSubscription = AppState.addEventListener(
        'change',
        _handleAppStateChange
      );

      return () => {
        // AppState.removeEventListener('change', _handleAppStateChange);
        appStateSubscription.remove();
        initialized.current = false;
        reference
          .child('users')
          .child(userConsumerId)
          .child('contacts')
          .off('value');
      };
    }, [])
  );

  const _handleAppStateChange = async (nextAppState) => {
    if (
      appState?.current?.match(/inactive|background/) &&
      nextAppState === 'active'
    ) {
      await getApp()
        .database(ENV.REALTIME_DATABASE)
        .goOnline()
        .done(
          () => setUserStatus('online'),
          (error) => console.error('_handleAppStateChange', error)
        );
    }
    appState.current = nextAppState;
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
  const updateAllUsers = (list) => {
    let allUsers = usrseRef.current.filter((element) => {
      return element.partyId !== list[0].partyId;
    });
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setUsers((pre) => [...list, ...allUsers]);
    usrseRef.current = [...list, ...allUsers];
  };

  const liveUpdate = async () => {
    try {
      const yourMobileNumber = userConsumerId;
      reference
        .child('users')
        .child(yourMobileNumber)
        .child('contacts')
        .orderByChild('lastMessageTimeStamp')
        .limitToLast(1)
        .on(
          'value',
          async function (snapshot) {
            if (initialized.current === false) {
              initialized.current = true;
              return;
            } else {
              let contactList = [];
              let newList = snapshot.val();
              const mkm = Object.keys(newList);

              const response =
                await API.API_Calls.General.getConsumersChatProfiles({
                  idList: mkm.join(','),
                });
              response.body.getConsumersChatprofilesAPIResponse.forEach(
                (element, index) => {
                  let nameFromContact =
                    OptimizedContacts !== undefined
                      ? OptimizedContacts[element.mobile]
                      : undefined;
                  let name;
                  if (nameFromContact !== undefined) {
                    name = nameFromContact;
                  } else if (element.englishName.includes('*')) {
                    name = element.mobile;
                  } else {
                    const fullName = languageUtil.translate({
                      ar: element.arabicName,
                      en: element.englishName,
                    });

                    let nameArray = fullName.split(' ');

                    nameArray =
                      nameArray[0] + ' ' + nameArray[nameArray.length - 1];
                    name = nameArray;
                  }

                  contactList.push({
                    name: name,
                    img: element.logoUrl,
                    mobile: element.mobile,
                    counter: newList[`${element.id}`].numberOfUnread,
                    status: newList[`${element.id}`].status,
                    lastMessageTime: Util.Functions.ChatConvertTime(
                      newList[`${element.id}`].lastMessageTimeStamp
                    ),
                    sortingTime: newList[`${element.id}`].lastMessageTimeStamp,
                    lastMessage: newList[`${element.id}`].lastMessage,
                    sender: newList[`${element.id}`].sender,
                    partyId: element.id,
                    preferedLanguage: element.preferedLanguage,
                  });
                }
              );
              updateAllUsers(contactList);
            }
          },
          (e) => {
            console.error(e);
          }
        );
    } catch (e) {
      console.error(e);
    }
  };

  const allUserList = async () => {
    let contactList = [];

    try {
      await setUserStatus('online');
      await getApp()
        .database(ENV.REALTIME_DATABASE)
        .goOnline()
        .done(
          () => setUserStatus('online'),
          (error) => console.error('allUserList', error)
        );
    } catch (e) {
      console.error(e);
    }
    return new Promise(async (resolve, reject) => {
      try {
        /* this should return the list of the contact that the user previously had a chat with
         *  */
        const auther = await auth().signInWithCustomToken(firebaseToken);
        const yourMobileNumber = userConsumerId;

        await reference
          .child('users')
          .child(yourMobileNumber)
          .child('contacts')
          .orderByChild('lastMessageTimeStamp')
          .limitToLast(25)
          .once(
            'value',
            async function (snapshot) {
              let contactList = [];
              setUpdate(true);
              let newList = snapshot.val();
              if (newList === null) {
                setUsers([]);
                return;
              }
              const mkm = Object.keys(newList);
              const response =
                await API.API_Calls.General.getConsumersChatProfiles({
                  idList: mkm.join(','),
                });
              response.body.getConsumersChatprofilesAPIResponse.forEach(
                (element, index) => {
                  let nameFromContact =
                    OptimizedContacts !== undefined
                      ? OptimizedContacts[element.mobile]
                      : undefined;
                  let name;
                  if (nameFromContact !== undefined) {
                    name = nameFromContact;
                  } else if (element.englishName.includes('*')) {
                    name = element.mobile;
                  } else {
                    const fullName =
                      i18n.language === 'en'
                        ? element.englishName
                        : element.arabicName;

                    let nameArray = fullName.split(' ');
                    nameArray =
                      nameArray[0] + ' ' + nameArray[nameArray.length - 1];
                    name = nameArray;
                  }

                  contactList.push({
                    name: name,
                    img: element.logoUrl,
                    mobile: element.mobile,
                    counter: newList[`${element.id}`].numberOfUnread,
                    status: newList[`${element.id}`].status,
                    lastMessageTime: Util.Functions.ChatConvertTime(
                      newList[`${element.id}`].lastMessageTimeStamp
                    ),
                    sortingTime: newList[`${element.id}`].lastMessageTimeStamp,
                    lastMessage: newList[`${element.id}`].lastMessage,
                    sender: newList[`${element.id}`].sender,
                    partyId: element.id,
                    preferedLanguage: element.preferedLanguage,
                  });
                }
              );
              let sortedList = _.sortBy(contactList, (x) => {
                return x.sortingTime;
              });

              const finalList = sortedList.reverse();
              setUsers(finalList);
              usrseRef.current = finalList;
              setUpdate(false);
              await liveUpdate();
            },
            (e) => console.error('getConsumersChatProfiles', e)
          );

        resolve();
      } catch (e) {
        console.error(e);
        setUpdate(false);
        resolve();
      }
    });
  };

  const addNewContactToggle = () => {
    modalRef.current.open('top');
    setIsContactsOpen(!isContactsOpen);
  };
  const goBack = () => {
    navigation.goBack();
  };

  const onNamePress = async (item) => {
    let newItem = {
      name: item.fullName,
      mobile: item.mobile,
    };
    modalRef.current.close();
    props.navigation.navigate('Chat_Item', {
      selectedContact: newItem,
      fromNotification: true,
    });
    // modalRef.current.close();
  };
  const closeContactPage = (contacts) => {
    modalRef.current.close();
  };
  const isWithCounter = (counter: any): boolean => {
    return counter === 0 || counter === null || counter === undefined;
  };
  const renderRow = ({ item }) => {
    return (
      <Card style={{ marginBottom: 10 }}>
        <TouchableOpacity
          onPress={() =>
            props.navigation.navigate('Chat_Item', {
              selectedContact: { ...item },
            })
          }
          style={{}}
        >
          <View
            {...getTestId('View.602a953d-eff5-42e9-9f93-e8354dc66ef6')}
            style={style.rowMainContainer}
          >
            <View
              {...getTestId('View.8ca24880-301d-40d3-9fa9-4031e65a2181')}
              style={style.rowImageContainer}
            >
              <CircleIconView
                {...getTestId(
                  'CircleIconView.94e4e848-2594-4eb9-88c6-7579230ec57d'
                )}
                type={
                  item.img
                    ? 'img'
                    : allowedMobilesReg.test(item.name)
                    ? 'icon'
                    : 'text'
                }
                icon={
                  item.img
                    ? { name: item.img }
                    : allowedMobilesReg.test(item.name)
                    ? { name: 'Profile', color: AppStylesV2.content_inverted }
                    : { color: AppStylesV2.content_inverted }
                }
                size={40}
                bg={Util.Functions.GetNameBgColor(item.name)}
                label={item.name}
              />
              <View
                {...getTestId('View.704a7f73-cc36-4321-820a-5daa1a9daa85')}
                style={{ marginLeft: 10, width: '100%' }}
              >
                <Text
                  {...getTestId('Text.7ec0e06b-c8f6-44e7-bbc7-537c51379fe6')}
                  style={{}}
                  numberOfLines={1}
                  size={6}
                >
                  {item.name}
                </Text>

                <Text
                  {...getTestId('Text.3f429e6d-cc15-44d9-98a2-aba0b99ac76e')}
                  style={{}}
                  numberOfLines={1}
                  size={3}
                >
                  {item.lastMessage}
                </Text>
              </View>
            </View>
            <View
              {...getTestId('View.aabfd228-c271-4e65-ab9e-c929dfeb3026')}
              size={3}
              style={{ alignItems: 'flex-end', height: '100%' }}
            >
              <Text
                {...getTestId('Text.83116b61-48d9-43ac-9b3a-0560068aa5c3')}
                style={{}}
              >
                {item.lastMessageTime}
              </Text>

              {item?.status?.length !== 0 && item.sender === userConsumerId ? (
                <View
                  {...getTestId('View.7b960b5b-9dfd-40fc-a906-3f75f80449b1')}
                  style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: 5,
                  }}
                >
                  <Icon
                    {...getTestId('Icon.8d1af0e7-9908-400d-a13a-8c95aeb88d5f')}
                    name={item.status === 'sent' ? 'OneTick' : 'TwoTicks'}
                    width={13}
                    height={13}
                    fill={AppStylesV2.content_paragraph}
                  />
                </View>
              ) : isWithCounter(item.counter) ? (
                <View
                  {...getTestId('View.04d56975-f8d0-4e60-8993-57395ada0d8d')}
                />
              ) : (
                <View
                  {...getTestId('View.5b05360d-115f-4677-90c5-a49c3bd65ca8')}
                  style={style.counter}
                >
                  <Text
                    {...getTestId('Text.df9b7760-a22f-4465-bd4f-a3b246819f1e')}
                    size={3}
                    style={{ color: AppStylesV2.content_inverted }}
                  >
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
      <PageContainer
        {...getTestId('PageContainer.3bf5ddb0-d5cf-4da4-85e5-238771952fa6')}
        withPadding={false}
        bgColor={AppStylesV2.background_default}
        style={{ flex: 1 }}
      >
        <AppHeader
          withGradiant={true}
          icon={'Chat'}
          headerText={t('general.chat')}
          leftIcon={{ icon: 'Back', action: goBack }}
          rightIcon={[{ icon: 'Plus', action: addNewContactToggle }]}
        />
        <View
          {...getTestId('View.035fcdd4-b90a-4d30-b5bf-f024575987ee')}
          style={{ flex: 1 }}
        >
          {users === null ? (
            <View
              {...getTestId('View.c8ee1126-4323-4d2c-9fb5-6f2123e4e077')}
              style={style.mainContainer}
            >
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.bcf47c87-7b58-4471-b1dd-0c3268419e30'
                )}
              />
            </View>
          ) : users.length !== 0 ? (
            <FlatList
              {...getTestId('FlatList.966ed2b9-10f0-468a-8de6-d6b56b982532')}
              style={{ flex: 1 }}
              contentContainerStyle={style.list}
              data={users}
              renderItem={renderRow}
              keyExtractor={(item, index) => item.partyId}
              extraData={update}
            />
          ) : (
            <View
              {...getTestId('View.9981a006-432e-482b-b3f4-a4bb262e55d2')}
              style={style.emptyListContainer}
            >
              <Text
                {...getTestId('Text.f921da08-ff42-4182-a146-8cd471e59ab5')}
                style={{ textAlign: 'center' }}
                size={5}
              >
                {t('chat.messages.1')}
              </Text>
            </View>
          )}
        </View>
      </PageContainer>
      <SliderModalV2
        {...getTestId('SliderModalV2.f24988ef-a870-4e13-acf5-30b35606fc1e')}
        ref={modalRef}
        isFullPage={true}
        headerProps={{
          icon: 'ContactsWhite',
          headerText: 'Contacts',
          showHeaderTextAsTitle: true,
          leftIcon: { icon: 'Back', action: closeContactPage },
        }}
      >
        <ChatContacts
          {...getTestId('ChatContacts.f1d73fc7-8c27-42ce-b570-7f75bc758149')}
          onPress={onNamePress}
        />
      </SliderModalV2>
    </>
  );
};
