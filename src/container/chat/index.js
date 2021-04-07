//@flow
import * as React from "react";
import { View, TouchableOpacity, Text, FlatList, SafeAreaView } from "react-native";
// import { ListItem } from 'react-native-elements'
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
import firebase from "firebase";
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
  const [otherPersonName, setOtherPersonName] = React.useState("");
  const [allUsers, setAllUsers] = React.useState([]);
  const [readStatus, setReadStatus] = React.useState(true);
  const [counter, setCounter]= React.useState(0)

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

    const yourMobileNumber = reduxState.UserDetails.mobile;
    const usersList = [];
    const allList = [];
    for (let i = 0; i < reduxState.ContactsList.length; i++) {
      if (reduxState.ContactsList[i].isURPay) {
        // console.log("this is a the full name of the user", reduxState.ContactsList[i].fullName)
        let phoneNumber = reduxState.ContactsList[i].mobile;
        let fullName = reduxState.ContactsList[i].fullName;
        let test= true;


        const previousChat = firebase.database()
          .ref("messages");

        previousChat.child(yourMobileNumber)
          .child(reduxState.ContactsList[i].mobile)
          .on("value",function(snapshot) {
          // var a = snapshot.hasChildren();
          // console.log("this is the snap", snapshot.hasChildren(), i, yourMobileNumber)
          // if (snapshot.hasChildren()) {
            snapshot.forEach(function(childSnapshot) {
              // key will be "ada" the first time and "alan" the second time
              // var key = childSnapshot.key;
              // console.log("child key", childSnapshot.val().readStatus)
              console.log("readStatus i", readStatus, i);
              if (childSnapshot.val().readStatus === false) {
                test = false;
                console.log("inside if ")
                addCounter();
                // addReadStatusToggle();
                setReadStatus(childSnapshot.val().readStatus);
                console.log("readStatus i", readStatus, i);
                console.log("this is val", childSnapshot.val().readStatus);
                // break;
              }
              // if(childSnapshot.val().readStatus === true){
              //   setReadStatus(childSnapshot.val().readStatus)
              // }
                // else{
                //   setReadStatus(true);
                // }

                // childData will be the actual contents of the child
                // var childData = childSnapshot.val();
                });
            // console.log("this is val",snapshot.val())
            // // const newSnap =snapshot.val();
            // // newSnap.
            // if(snapshot.val().readStatus == false){
            //   console.log("this is val",snapshot.val().readStatus)
            // }

            console.log("this is before user last", readStatus);
            usersList.push({ "name": fullName, "phone": phoneNumber, "readStatus": readStatus });
            // console.log("inside if snap", usersList)
            setUsers(usersList);
            // addReadStatusToggle();
            // setReadStatus(true)


          // }

        });
        // if(isContactsOpen){

        // allList.push({ "name": fullName, "phone": phoneNumber, "readStatus": readStatus });
        // // console.log("all list", allList)
        // setAllUsers(allList);
        // //}


      }


      // setUsers(usersList);
    }
    // setReadStatus(true)
    // users.push({ "name": firstName, "phone": phoneNumber });
    // console.log("info", phoneNumber, firstName);

  }, []);

  const addReadStatusToggle =()=>{
    setReadStatus(!readStatus)
  }
  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };
  const addChatToggle = () => {
    setIsChatOpen(!isChatOpen);
  };
  const addCounter = ()=>{
    setCounter(counter => counter+1)
  }
  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const onPressName = (selectedContact) => {
    // console.log("target ", selectedContact.target);
    // console.log("this is memo props", selectedContact._dispatchInstances.memoizedProps.children);
    setSelectedContact(selectedContact);

  };
  //to show the all contact
  const onButtonPress = () => {
    addNewContactToggle();
    setUsers(allUsers);


  };
  const onNamePress = (item) => {
    setSelectedContact(item.phone);
    setOtherPersonName(item.name);
    setCounter(0);
    addChatToggle();
    addNewContactToggle();
    // addReadStatusToggle();
  };
  const renderRow = ({ item }) => {
    console.log("this is item.readStatus", item.readStatus);
    return (
      <View>
        <TouchableOpacity
          onPress={onNamePress.bind(this, item)}
          style={{ padding: 10, borderBottomColor: "#cccccc", borderBottomWidth: 1 }}>
          <Text style={{ fontSize: 20 }}>
            {item.name}
          </Text>
          <View>{counter>0?  <Text>{counter} Not Read</Text>: <Text>Read</Text>}</View>
        </TouchableOpacity>
      </View>
    );
  };
console.log("this is counter",counter)
  return (
    <>
      {/*{ selectedContacts.length === 0 &&*/}
      {isChatOpen == false &&
      <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
        <AppHeader headerText={"Chat"} leftIcon={{ icon: "Back", action: goBack }} />
        <View>
          <FlatList
            data={users}
            renderItem={renderRow}
            keyExtractor={item => item.name}
            // keyExtractor={(item, index) => index.toString()}
          />
        </View>

        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 5, right: 5 }}
          style={style.addIconContainer}>
          <Button_Icon style={style.addIcon} icon={"Plus"}
                       color={AppStyles.base_color_10} size={15}
                       onPress={onButtonPress} />
          <Text size={4}
                style={{ color: AppStyles.primary_color_2, marginLeft: 5 }}>Add a
            new Chat</Text>
        </TouchableOpacity>
        <View>
          {/*need to fix the URPayContacts to bbe able to get a new UR contact*/}
          {/*and start a conversation with*/}
        </View>
      </PageContainer>
      }

      {

      }


      {isChatOpen == true && selectedContact != "" &&
      <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
        <AppHeader headerText={otherPersonName} leftIcon={{ icon: "Back", action: addChatToggle }} />
        <Chat_Item selectedContact={selectedContact}></Chat_Item>
      </PageContainer>
      }
    </>

  );
};
