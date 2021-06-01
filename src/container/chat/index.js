//@flow
import * as React from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  Image,
} from 'react-native';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Pages_URPayContacts} from '../../components/Pages.URPayContacts';
import {SliderModal} from '../../components/SliderModal';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {Chat_Item} from './item';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import * as _ from 'lodash';
import Card from '../../components/Card';
import Text from '../../components/Text';
import Pages_ContactsList from '../../components/Pages.ContactsList';
import Icon from '../../components/Icons';
import {PrivateRoutes} from '../../routes/RoutesList';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ProfilePicture} from '../../components/ProfilePicture';
import database from '@react-native-firebase/database';
import {CircleIconView} from '../../components/CircleIconView';
import {GradientContainer} from '../../components/GradientContainer';

type Props = {
  navigation: any,
};
export const Chat = (props) => {
  const {navigation} = props;
  const {t} = useTranslation();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const [selectedContact, setSelectedContact] = React.useState(null);
  const contactsListRef = React.useRef();
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [users, setUsers] = React.useState(null);

  const usersList = [];
  const reference = database().ref('messages');
  React.useEffect(() => {});
  React.useEffect(() => {
    allUserList();
    setTimeout(() => {
      setUsers(usersList);
    }, 5000);
  }, [selectedContact]);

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
    return new Promise(async (resolve, reject) => {
      try {
        /* this should return the list of the contact that the user previously had a chat with
         *  */
        const yourMobileNumber = reduxState.UserDetails.mobile;

        reference
          .child(yourMobileNumber)
          .on('value', async function (snapshot) {
            //todo optimization
            snapshot.forEach((element) => {
              let userObject = {};
              const newUser = _.find(reduxState.ContactsList, function (o) {
                return o.mobile === element.key;
              });
              if (newUser == undefined) {
                userObject.name = element.key;
                userObject.img = null;
              } else {
                userObject.name = newUser.fullName;
                userObject.img = newUser.img;
              }
              userObject.mobile = element.key;

              let unread = 0;
              element.forEach((innerElement) => {
                if (innerElement.val().readStatus === false) {
                  unread++;
                }
              });
              userObject.counter = unread;
              console.log(
                'ref +++++++',
                element.ref.limitToLast(1).once('value'),
              );
              getLastMessage(element, userObject);
            });
          });
        setLoading(false);
        resolve();
      } catch (e) {
        setLoading(false);
        console.log(e);

        resolve();
      }
    });
  };

  const getLastMessage = async (ref: Object, userObject: Object) => {
    try {
      const lastMS = await ref.ref.limitToLast(1).once('value');
      userObject.lastMessage =
        lastMS.val()[Object.keys(lastMS.val())[0]].message;
      userObject.lastMessageTime = convertTime(
        lastMS.val()[Object.keys(lastMS.val())[0]].time,
      );
      usersList.push(userObject);
    } catch (e) {
      console.log(e);
    }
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
    console.log('here is Item', item);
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
    console.log('heris the itm', item.img);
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
                type={item.img ? 'img' : 'text'}
                icon={item.img ? {name: item.img} : {color: '#fff'}}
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

              {item.counter === 0 ? (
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
      {selectedContact == null && (
        <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_4}>
          {chatHeader()}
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
              />
            )}
          </View>
        </PageContainer>
      )}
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
