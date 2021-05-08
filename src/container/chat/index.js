//@flow
import * as React from "react";
import { View, TouchableOpacity, Text, FlatList, SafeAreaView } from "react-native";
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
import moment from "moment";
import * as _ from "lodash";
import Pages_ContactsList from "../../components/Pages.ContactsList";
import Icon from "../../components/Icons";
import { PrivateRoutes } from "../../routes/RoutesList";


type Props = {
  navigation: any,
};
export const Chat = (props) => {
  const { navigation } = props;
  const { t } = useTranslation();
  const [person, setPerson] = React.useState({ name: "", phone: "" });
  const [textMessage, setTextMessage] = React.useState(null);
  const [messageList, setMessageList] = React.useState([]);
  const reduxState: ReducerTypes = useSelector(state => state);
  const [newUpdate, setNewUpdate] = React.useState(null);
  // const [selectedContacts, setSelectedContacts] = React.useState([]);
  const [selectedContact, setSelectedContact] = React.useState(null);
  const contactsListRef = React.useRef();
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [users, setUsers] = React.useState([]);
  const [otherPersonName, setOtherPersonName] = React.useState("");
  const [allUsers, setAllUsers] = React.useState([]);
  const [readStatus, setReadStatus] = React.useState(true);
  const [loading, setLoading] = React.useState(false);
  const usersList = [];


  // const [counter, setCounter] = React.useState(null);
  console.log("this is contact list", selectedContact);

  React.useEffect(() => {
    allUserList();
    setTimeout(() => setUsers(usersList), 2000);
      // setUsers(usersList);

    // let numberX;
    // /* this should return the list of the contact that the user previously had a chat with
    // *  */
    // const yourMobileNumber = reduxState.UserDetails.mobile;
    // let usersList = [];
    // const allList = [];
    // let numberOfUnread;
    // let lastMessage;
    // let messageTime;
    // for (let i = 0; i < reduxState.ContactsList.length; i++) {
    //   if (reduxState.ContactsList[i].isURPay) {
    //     let phoneNumber = reduxState.ContactsList[i].mobile;
    //     let fullName = reduxState.ContactsList[i].fullName;
    //     const previousChat = firebase.database()
    //       .ref("messages");
    //     previousChat.child(yourMobileNumber)
    //       .child(reduxState.ContactsList[i].mobile)
    //       .orderByChild("readStatus").equalTo(false)
    //       .limitToLast(20)
    //       .on("value", function(snapshot) {
    //         console.log("inside func+++++", snapshot.numChildren());
    //         console.log("inside func+++++", snapshot);
    //         numberOfUnread = snapshot.numChildren();
    //       });
    //      previousChat.child(yourMobileNumber)
    //       .child(reduxState.ContactsList[i].mobile)
    //       .limitToLast(1)
    //       .on("value", function(snapshot) {
    //         snapshot.forEach(element => {
    //          // setLastMessage(element.val().message) ;
    //          lastMessage = element.val().message
    //           messageTime = element.val().time;
    //           console.log("message---------------", element.val());
    //           // console.log("this is userslist----------", usersList);
    //         });
    //       }).then(()=>{
    //     if (lastMessage !== "") {
    //       usersList.push({
    //         name: fullName,
    //         mobile: phoneNumber,
    //         readStatus: readStatus,
    //         counter: numberOfUnread,
    //         lastMessage: lastMessage,
    //       });
    //
    //     }}
    //     )
    //     console.log("last message", lastMessage);
    //
    //     // if (lastMessage !== "") {
    //     //   usersList.push({
    //     //     name: fullName,
    //     //     mobile: phoneNumber,
    //     //     readStatus: readStatus,
    //     //     counter: numberOfUnread,
    //     //     lastMessage: lastMessage,
    //     //   });
    //     //
    //     // }
    //
    //     // setLastMessage(null);
    //     lastMessage ="";
    //   }
    // }
    // console.log("j--------->", usersList);
    // setUsers(usersList);

  }, [selectedContact]);

  const convertTime = time => {
    const momentDate = moment(time);
    return moment(momentDate).calendar(null, {
      lastDay: "[Yesterday]",
      sameDay: "h:mm a",
      nextDay: "[Tomorrow]",
      lastWeek: "[last] dddd",
      nextWeek: "dddd",
      sameElse: "DD-MM-YYYY",
    });
    // let d = new Date(time);
    // let c = new Date();
    // // let result="";
    // // the day and month
    //
    // //
    // // let result = (d.getHours() < 10 ? "0" : "") + d.getHours() + ":";
    // // if(d.getHours()<13){
    // //  let result = (d.getHours() < 10 ? "0" : "") + d.getHours() + ":";
    // // // }
    // //
    // // result += (d.getMinutes() < 10 ? "0" : "") + d.getMinutes();
    // // if (c.getDay() !== d.getDay()) {
    // //   result = d.getDay() + "/" + d.getMonth() + " " + result;
    // // }
    // let result = moment(time).format("h:mm")
  };
  const allUserList = async () => {
    return new Promise(async (resolve, reject) => {
      try {
        let numberX;
        /* this should return the list of the contact that the user previously had a chat with
        *  */
        const yourMobileNumber = reduxState.UserDetails.mobile;

        const allList = [];
        let numberOfUnread = 0;
        let lastMessage = "";
        let lastMessageTime = null;
        const previousChat = firebase.database()
          .ref("messages");
        previousChat.child(yourMobileNumber).on("value", async function(snapshot) {
          // console.log("-----all children", snapshot);
          // let userObject = {};

          //todo optimization
          snapshot.forEach(element => {
            let userObject = {};
            // console.log("=====one element", element.key);
            const newUser = _.find(reduxState.ContactsList, function(o) {

              // console.log(o.mobile);
              return o.mobile === element.key;
            });
            if (newUser == undefined) {

              userObject.name = element.key;

            } else {
              console.log("inside else");
              userObject.name = newUser.fullName;
            }
            userObject.mobile = element.key;
            // console.log("====== unread",element.ref.equalTo(false))

            // element.val().equalTo(false)
            let unread = 0;
            element.forEach(innerElement => {

              console.log("_____inner", innerElement.val()["readStatus"]);
              if (innerElement.val()["readStatus"] === false) {

                unread++;

              }

            });

            userObject.counter = unread;
            console.log("before get last", userObject);
            getLastMessage(element.ref, userObject);


          });
          console.log("list++++++++", usersList);
        });
        // for (let i = 0; i < reduxState.ContactsList.length; i++) {
        //   if (reduxState.ContactsList[i].isURPay) {
        //     let phoneNumber = reduxState.ContactsList[i].mobile;
        //     let fullName = reduxState.ContactsList[i].fullName;
        //
        //     await previousChat.child(yourMobileNumber)
        //       // .child(reduxState.ContactsList[i].mobile)
        //       .orderByChild("readStatus").equalTo(false)
        //       .limitToLast(20)
        //       .once("value", function(snapshot) {
        //         console.log("inside func+++++", snapshot.numChildren());
        //         console.log("inside func+++++", snapshot);
        //         numberOfUnread = snapshot.numChildren();
        //       });
        //     await previousChat.child(yourMobileNumber)
        //       .child(reduxState.ContactsList[i].mobile)
        //       .limitToLast(1)
        //       .once("value", function(snapshot) {
        //         snapshot.forEach(element => {
        //           // setLastMessage(element.val().message) ;
        //           lastMessage = element.val().message;
        //           lastMessageTime = convertTime(element.val().time);
        //           console.log("-------time", lastMessageTime);
        //
        //         });
        //       });
        //     if (lastMessage !== "") {
        //       usersList.push({
        //         name: fullName,
        //         mobile: phoneNumber,
        //         // readStatus: readStatus,
        //         counter: numberOfUnread,
        //         lastMessage: lastMessage,
        //         lastMessageTime: lastMessageTime,
        //       });
        //       console.log("------> user list", usersList);
        //
        //     }
        //     lastMessage = "";
        //   }
        // }
        // setTimeout(() => setUsers(usersList),  10000);


        resolve();
      } catch (e) {
        console.log(e);
        resolve();
      }
    });
  };


  const getLastMessage = async (ref: string, userObject: Object) => {

    try {
      const lastMS = await ref.limitToLast(1).get();
      userObject.lastMessage = lastMS.val()[Object.keys(lastMS.val())[0]].message;
      userObject.lastMessageTime = convertTime(lastMS.val()[Object.keys(lastMS.val())[0]].time);
      console.log("++++++", lastMS.val()[Object.keys(lastMS.val())[0]].message);
      console.log("0000000000", userObject);
      usersList.push(userObject);

    } catch (e) {

      console.log(e);
    }
  };
  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };
  // const goBack = React.useCallback(() => {
  //   props.navigation.goBack();
  // }, []);
  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const onNamePress = (item) => {
    props.navigation.navigate("Chat_Item", { selectedContact: item });
  };
  const closeContactPage = (contacts) => {
    if (contacts) {
      props.navigation.navigate("Chat_Item", { selectedContact: contacts });
    }
    contactsListRef.current.onClose();
  };
  const renderRow = ({ item }) => {
    return (
      <View>
        <TouchableOpacity
          onPress={onNamePress.bind(this, item)}
          style={{ padding: 10, borderBottomColor: "#cccccc", borderBottomWidth: 1 }}>
          <Text style={{ fontSize: 20 }}>
            {item.name}
          </Text>
          <View>
            <Text>
              {item.counter}
            </Text>
          </View>
          <View>
            <Text>
              {item.lastMessage}
            </Text>
          </View>
          <View>
            <Text>
              {item.lastMessageTime}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <>
      {
        selectedContact == null &&
        <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
          <AppHeader headerText={"Chat"} leftIcon={{ icon: "Back", action: goBack }}
                     rightIcon={[{ icon: "Plus", action: addNewContactToggle }]} />
          <View>
            <FlatList
              data={users}
              renderItem={renderRow}
              keyExtractor={item => item.name}
            />
          </View>
        </PageContainer>
      }
      {isContactsOpen === true &&
      <SliderModal ref={contactsListRef} onClose={addNewContactToggle} isModal={true}
                   closeOnClickOutside={false}
                   heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
        <Pages_URPayContacts txnType={"chat"} selectedContactsList={[]}
                             close={closeContactPage} />
      </SliderModal>
      }
    </>

  );
};
