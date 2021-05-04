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
import Pages_ContactsList from "../../components/Pages.ContactsList";
import Icon from "../../components/Icons";
import { PrivateRoutes } from "../../routes/RoutesList";


type Props = {
  navigation: any,
};
export const Chat = (props: Props) => {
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
  // const [lastMessage, setLastMessage] = React.useState(null)


  // const [counter, setCounter] = React.useState(null);
  console.log("this is contact list", selectedContact);

  React.useEffect(() => {
    allUserList()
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

  const allUserList = async () =>{
    return new Promise(async (resolve, reject) => {
      try {
        let numberX;
        /* this should return the list of the contact that the user previously had a chat with
        *  */
        const yourMobileNumber = reduxState.UserDetails.mobile;
        let usersList = [];
        const allList = [];
        let numberOfUnread;
        let lastMessage;
        let messageTime;
        for (let i = 0; i < reduxState.ContactsList.length; i++) {
          if (reduxState.ContactsList[i].isURPay) {
            let phoneNumber = reduxState.ContactsList[i].mobile;
            let fullName = reduxState.ContactsList[i].fullName;
            const previousChat = firebase.database()
              .ref("messages");
            await previousChat.child(yourMobileNumber)
              .child(reduxState.ContactsList[i].mobile)
              .orderByChild("readStatus").equalTo(false)
              .limitToLast(20)
              .on("value", function(snapshot) {
                console.log("inside func+++++", snapshot.numChildren());
                console.log("inside func+++++", snapshot);
                numberOfUnread = snapshot.numChildren();
              });
            await previousChat.child(yourMobileNumber)
              .child(reduxState.ContactsList[i].mobile)
              .limitToLast(1)
              .on("value", function(snapshot) {
                snapshot.forEach(element => {
                  // setLastMessage(element.val().message) ;
                  lastMessage = element.val().message
                  // messageTime = element.val().time;
                  console.log("message---------------", element.val());
                  // console.log("this is userslist----------", usersList);
                });
              });
            console.log("last message", lastMessage);
            if (lastMessage !== "") {
              usersList.push({
                name: fullName,
                mobile: phoneNumber,
                readStatus: readStatus,
                counter: numberOfUnread,
                lastMessage: lastMessage,
              });

            }
            // setLastMessage(null);
            lastMessage = "";
          }
        }
        console.log("j--------->", usersList);
        setUsers(usersList);
        resolve();
      } catch (e){
        console.log(e);
        resolve();
      }
    })
  };
  // const addLastMessage =(snapshot)=>{
  //   snapshot.forEach(element => {
  //     // setLastMessage(element.val().message) ;
  //     lastMessage = element.val().message
  //     // messageTime = element.val().time;
  //     console.log("message---------------", element.val());
  //     // console.log("this is userslist----------", usersList);
  //   });
  //
  // }
  // const assign
  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };
  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const onNamePress = (item) => {
    console.log("inside name press -----", item);
    props.navigation.navigate("Chat_Item", { selectedContact: item });
  };
  const closeContactPage = (contacts) => {
    console.log("----Contacts: ", contacts);
    if (contacts) {
      props.navigation.navigate("Chat_Item", { selectedContact: contacts });
    }
    contactsListRef.current.onClose();
  };

  const renderRow = ({ item }) => {
    console.log("this is the last massage", item);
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
