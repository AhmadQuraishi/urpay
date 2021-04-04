//@flow
import * as React from "react";
import { View, TouchableOpacity, Text, FlatList, SafeAreaView } from "react-native";
// import firebase from "firebase";
import User from "./user";
// import Pages_ContactsList from "../../components/Pages.ContactsList";
// import API from "../../api";
// import { SetToast } from "../../redux/redux.actions/setToast";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useSelector } from "react-redux";
import { Pages_URPayContacts } from "../../components/Pages.URPayContacts";
import { SliderModal } from "../../components/SliderModal";
import { Util } from "../../util";
import style from "../requests.bulkRequest/style";
import { Button_Icon } from "../../components/Button.Icon";
import { AppStyles } from "../../App.style";
import { Chat_Item } from "./item";
import PageContainer from "../../components/PageContainer";
import { AppHeader } from "../../components/AppHeader";
import { useTranslation } from "react-i18next";
// import database from '@react-native-firebase/database';
// import style from './style';
// import {AppHeader} from '../../components/AppHeader';
// import API from '../../api';
// import {useTranslation} from 'react-i18next';
// import {AppStyles} from '../../App.style';
// import {ListView} from '../../components/ListView';
// import {ActivityIndicator} from '../../components/ActivityIndicator';
// import {ListView_FlatListItemWithMoreMenu} from '../../components/ListView.FlatListItemWithMoreMenu';
// import {useDispatch, useSelector} from 'react-redux';
// import {SetToast} from '../../redux/redux.actions/setToast';
// import {Util} from '../../util';
// import Text from '../../components/Text';
// import {Loader} from '../../components/Loader';
// import type {ReducerTypes} from '../../redux/redux.reducers';
// import PageContainer from '../../components/PageContainer';
// import SetNotificationsCounter from '../../redux/redux.actions/setNotificationsCounter';

type Props = {};
export const Chat = (props: Props) => {
  const { t } = useTranslation();
  const [person, setPerson] = React.useState({ name: "", phone: "" });
  const [textMessage, setTextMessage] = React.useState(null);
  const [messageList, setMessageList] = React.useState([]);
  const reduxState: ReducerTypes = useSelector(state => state);
  // const [selectedContacts, setSelectedContacts] = React.useState([]);
  const [selectedContact, setSelectedContact] = React.useState("");
  const contactsListRef = React.useRef();
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [users, setUsers] = React.useState([]);
  console.log("contactDetails", reduxState.ContactsList[0].mobile);

  for (let i = 0; i < reduxState.ContactsList.length; i++) {
    if (reduxState.ContactsList[i].isURPay == true) {
      console.log("this is the contact the list", reduxState.ContactsList[i]);
      console.log(reduxState.ContactsList[i].fullName);
      // setPerson({name: reduxState.ContactsList[i].fullName, phone: reduxState.ContactsList[i].phone})
      // const contactList = reduxState.ContactsList[i];
      break;
    }

  }
  React.useEffect(() => {
    // this.renderRow(item)
    // Your code here
    // we need to retrive the the users we previously message
    // firebase.database().ref(user phone number).key() which should bring all the
    // phone number of the other users and should show a the name that assosiated with that number
    // we might need to use the forEach to implement that.
    // let dbRef = firebase.database().ref("users");
    // dbRef.on("child_added", val => {
    //
    //   let person = val.val();
    //   console.log("this is person",person)
    //
    //   // person.phone = val.key;
    //   console.log("this is a person", person.phone);
    //   console.log("all users", users);
    //   //reduxState.ContactsList


    /* this should return the list of the contact that the user previously had a chat with
    *  */
      for (let i = 0; i < reduxState.ContactsList.length; i++) {
        // let phoneNumber = reduxState.ContactsList[i].mobile;
        // let firstName = reduxState.ContactsList[i].firstName;
        if(reduxState.ContactsList[i].isURPay){
          let phoneNumber = reduxState.ContactsList[i].mobile;
          let firstName = reduxState.ContactsList[i].firstName;
          users.push({ "name": firstName, "phone": phoneNumber });
        }
        // users.push({ "name": firstName, "phone": phoneNumber });
        // console.log("info", phoneNumber, firstName);
      }
    //   users.push({ "name": person.name, "phone": "966585822545" });
    //   console.log("users ", users);
    //   // if (person.phone === User.phone) {
    //   //   User.name = person.name;
    //   //   console.log(person.name)
    //   //   // setUsers(person.name)
    //   // } else {
    //   //   // setUsers(prevUsers => {
    //   //   //   return {
    //   //   //     users: [...prevUsers.users, person],
    //   //   //   };
    //   //   // });
    //   // }
    // });
  }, [users]);
  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };
  const addChatToggle = () => {
    // setSelectedContact()
    setIsChatOpen(!isChatOpen);
  };
  const closeContactPage = (contacts) => {
    console.log("contact", contacts);
    if (contacts) {
      setSelectedContact(contacts);
    }
    contactsListRef.current.onClose();
  };
  console.log("this is from api");
  // console.log("this is the contact the list",reduxState.ContactsList)
  // const [showLoader, setShowLoader] = React.useState(false);
  // const selectedContactDetails = React.useRef({id: null, mobile: null});
  // const onPageClose = React.useCallback(() => {
  //   props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
  // }, []);
  // const onContactSelected = React.useCallback(async ({id, mobile}) => {
  //   try {
  //     setShowLoader(true);
  //     const response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({mobile: mobile});
  //     if (response.withError === true) {
  //       dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
  //       setShowLoader(false);
  //     } else {
  //       selectedContactDetails.current = {id: id, mobile: mobile};
  //       setShowLoader(false);
  //       setShowEnterAmount(true);
  //     }
  //   } catch (e) {
  //     setShowLoader(false);
  //     dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
  //   }
  //
  // }, []);
  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const onPressName = (selectedContact) => {
    console.log("target ", selectedContact.target);
    console.log("this is memo props", selectedContact._dispatchInstances.memoizedProps.children);
    setSelectedContact(selectedContact);

  };
  const renderRow = ({ item }) => {
    console.log("this is item", item);
    return (
      <View>
        <TouchableOpacity
          // onPress={setSelectedContact(item.name)}
          onPressIn={() => {
            setSelectedContact(item.phone);
          }}
          onPress={addChatToggle}
          style={{ padding: 10, borderBottomColor: "#cccccc", borderBottomWidth: 1 }}>
          <Text style={{ fontSize: 20 }}
            //onPress={onPressName.bind(this)}
            //     onPress={(event) => console.log("itttttt",item.name, event._dispatchInstances.memoizedProps)}
                onPress={(event) => event._dispatchInstances.memoizedProps}
            //      onPress={() => setSelectedContact(item.phone)}
          >
            {item.name}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  // console.log("length",selectedContact.length)
  return (
    <>
      {/*{ selectedContacts.length === 0 &&*/}
      {isChatOpen == false &&
      <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
        <AppHeader headerText={"Chat"} leftIcon={{ icon: "Back", action: goBack }} />

        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 5, right: 5 }}
          style={style.addIconContainer}>
          <Button_Icon style={style.addIcon} icon={"Plus"}
                       color={AppStyles.base_color_10} size={15}
                       onPress={addNewContactToggle} />
          <Text size={4}
                style={{ color: AppStyles.primary_color_2, marginLeft: 5 }}>Add a
            new Chat</Text>

        </TouchableOpacity>
        <View>
          {/*<SafeAreaView>*/}
            <FlatList
              data={users}
              renderItem={(renderRow)}
              keyExtractor={item => item.name}
            />
          {/*</SafeAreaView>*/}
        </View>
        <View>
          {/*need to fix the URPayContacts to bbe able to get a new UR contact*/}
          {/*and start a conversation with*/}
          {/*{*/}
          {/*  isContactsOpen == true &&*/}
          {/*  <SliderModal ref={contactsListRef} onClose={addNewContactToggle} isModal={true}*/}
          {/*               closeOnClickOutside={false}*/}
          {/*               heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>*/}
          {/*    <Pages_URPayContacts txnType={'chat'} selectedContactsList={selectedContact}*/}
          {/*                         close={closeContactPage}/>*/}
          {/*  </SliderModal>*/}

          {/*}*/}
        </View>
        {/*{console.log()}*/}


        {/*<View>*/}
        {/*  <TouchableOpacity>*/}
        {/*    <Text style={{fontSize: 20}}>{person.name}</Text>*/}
        {/*  </TouchableOpacity>*/}
        {/*</View>*/}


      </PageContainer>}

      {console.log("this is select abc", selectedContact)}
      {/*{selectedContacts.length > 1 &&*/}
      {/*<PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>*/}
      {/*  <AppHeader headerText={selectedContacts[0]} leftIcon={{icon: 'Back', action: goBack}}/>*/}
      {/*  <Chat_Item selectedContacts={selectedContacts[0]} ></Chat_Item>*/}
      {/*</PageContainer>*/}
      {/*}*/}
      {isChatOpen == true && selectedContact != "" &&
      <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
        {console.log("con", selectedContact)}
        <AppHeader headerText={selectedContact} leftIcon={{ icon: "Back", action: addChatToggle }} />
        <Chat_Item selectedContact={selectedContact}></Chat_Item>
      </PageContainer>
      }
    </>

  );
}
