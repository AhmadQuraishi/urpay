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


type Props = {};
export const Chat = (props: Props) => {
  const { t } = useTranslation();
  const [person, setPerson] = React.useState({ name: "", phone: "" });
  const [textMessage, setTextMessage] = React.useState(null);
  const [messageList, setMessageList] = React.useState([]);
  const reduxState: ReducerTypes = useSelector(state => state);
  // const [selectedContacts, setSelectedContacts] = React.useState([]);
  const [selectedContact, setSelectedContact] = React.useState(null);
  const contactsListRef = React.useRef();
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [users, setUsers] = React.useState([]);
  const [otherPersonName, setOtherPersonName] = React.useState("");
  const [allUsers, setAllUsers] = React.useState([]);
  const [readStatus, setReadStatus] = React.useState(true);
  // const [counter, setCounter] = React.useState(null);


  React.useEffect(() => {
    let numberX
    // let counterList=[];

    //
    // console.log("this is all counter",counter)
    // const addPhone = (phoneNumber) =>{
    //   console.log("phone num", phoneNumber)
    //
    // }
    /* this should return the list of the contact that the user previously had a chat with
    *  */
    const yourMobileNumber = reduxState.UserDetails.mobile;
    // const previousChat = firebase.database()
    //   .ref("messages");
    // previousChat.child(yourMobileNumber)
    //   // .child(reduxState.ContactsList[i].mobile)
    //   // .orderByChild("readStatus").equalTo(false)
    //   .on("child_added",  myTestFunction);



    let usersList = [];
    const allList = [];
    let numberOfUnread;
    let lastMessage;
    for (let i = 0; i < reduxState.ContactsList.length; i++) {
      if (reduxState.ContactsList[i].isURPay) {
        // console.log("this is a the full name of the user", reduxState.ContactsList[i].fullName)
        let phoneNumber = reduxState.ContactsList[i].mobile;
        let fullName = reduxState.ContactsList[i].fullName;

        // usersList.push({ "name": fullName, "phone": phoneNumber, "readStatus": readStatus });
        const previousChat = firebase.database()
          .ref("messages");
        previousChat.child(yourMobileNumber)
          .child(reduxState.ContactsList[i].mobile)
          .orderByChild("readStatus").equalTo(false)
          .limitToLast(20)
          .on("value",  function(snapshot){
            console.log("inside func+++++",snapshot)
            // snapshot.limitToLast(1)
            numberOfUnread = snapshot.numChildren()

          })
        previousChat.child(yourMobileNumber)
          .child(reduxState.ContactsList[i].mobile)
          .limitToLast(1)
          .on("value",  function(snapshot){

            //console.log("last message c+++++",
              snapshot.forEach(element =>{
                lastMessage = element.val().message
              console.log("message",element.val().message)
            })
            //)
            // snapshot.limitToLast(1)


          })

          // .on("value",  firebaseEventForValue)

          // .on("value",  firebaseEventForValue);
        // usersList.push({ "name": fullName, "phone": phoneNumber, "readStatus": readStatus,"counter":counter});
        console.log("global var",numberOfUnread)
        usersList.push({ "name": fullName, "phone": phoneNumber, "readStatus": readStatus,"counter":numberOfUnread,"lastMessage":lastMessage});
        lastMessage=""
      }
    }
    setUsers(usersList);


  }, [selectedContact]);
  const firebaseEventForValue = (snapshot) => {
    console.log("snapshot----->", snapshot.numChildren(),snapshot);


    // if()
    // snapshot.forEach(element =>{
    //
    //   counterList.push({"numberOfUnread":snapshot.numChildren(), "phone": element.val().from})
    //   console.log("for each value",element.val().from)
    // })
    console.log("snapshot number");
    // setCounter(counterList)

    // addUnreadCounter(snapshot.numChildren(),)
    // setCounter(counter => (counter + snapshot.numChildren()))
    // snapshot.forEach(function(childSnapshot) {
    // });
  };

  const myTestFunction=(data)=>{
    console.log('>>>>>>>>', data);
  }
  // const unReadMessage = ()=>{
  //   firebase.database()
  //     .ref("unread")
  //     .child() //this is the current user phone
  //     .child(phone)
  //   .on("value", function(snapshot) {
  //     console.log(snapshot)
  //     snapshot.forEach(function(child) {
  //       console.log("this is the child ref",child.ref)
  //       child.ref.update({
  //         readStatus: true
  //       });
  //     });
  // })
  // }
  // console.log("this is the user name", users);
  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };
  const addChatToggle = () => {
    setSelectedContact(null);
  };
  const addCounter = () => {
    // const newCounter = counter.numberOfUnread + 1;
    // setCounter({ numberOfUnread: newCounter });
    // console.log(counter);
  };
  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  //to show the all contact
  const onButtonPress = () => {
    addNewContactToggle();
    // setUsers(allUsers);


  };
  const onNamePress = (item) => {
    setSelectedContact(item);
    // item.counter=0
    // setCounter({ numberOfUnread: 0 });
  };

  const renderRow = ({ item }) => {
    // console.log("this is item.readStatus", item.readStatus);
    // console.log("inside render", item.name)
    return (
      <View>
        <TouchableOpacity
          onPress={onNamePress.bind(this, item)}
          style={{ padding: 10, borderBottomColor: "#cccccc", borderBottomWidth: 1 }}>
          <Text style={{ fontSize: 20 }}>
            {item.name}
          </Text>
          {/*<View><Text>{item.numUpdated}</Text></View>*/}
          <View>
            <Text>
              {/*{item.counter}*/}
              <Icon name={"MarketPlace"} width={25} height={25} fill={AppStyles.primary_color_2} ><View><Text>5</Text></View></Icon >
            </Text>
          </View>
          <View>
            <Text>
              {item.lastMessage}
            </Text>
          </View>

          {/*<View>{counter>0?  <Text>{counter} Not Read</Text>: <Text>Read</Text>}</View>*/}
        </TouchableOpacity>
      </View>
    );
  };
  // console.log("this is counter", counter);
  // console.log("----> ", users);
  return (
    <>
      {/*{ selectedContacts.length === 0 &&*/}
      {
        selectedContact == null &&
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
            {/*{*/}
            {/*  isContactsOpen &&*/}
            {/*  <Pages_ContactsList onClose={addChatToggle} onContactSelect={reduxState.ContactsList}*/}
            {/*                      navigation={props.navigation}*/}
            {/*                      type={"sendMoney"} />*/}
            {/*}*/}
            {/*need to fix the URPayContacts to bbe able to get a new UR contact*/}
            {/*and start a conversation with*/}
          </View>
        </PageContainer>
      }

      {
        selectedContact !== null &&
        <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
          <AppHeader headerText={selectedContact.name} leftIcon={{ icon: "Back", action: addChatToggle }} />
          <Chat_Item selectedContact={selectedContact}></Chat_Item>
        </PageContainer>
      }
    </>

  );
};
