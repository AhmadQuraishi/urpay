//@flow
import * as React from "react";
import { View, TouchableOpacity, Text, FlatList, SafeAreaView } from "react-native";
// import { ListItem } from 'react-native-elements'
// import firebase from "firebase";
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
import Pages_ContactsList from "../../components/Pages.ContactsList";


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
    const [counter, setCounter] = React.useState(0);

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

      const firebaseEventForValue = (snapshot) => {
        console.log("------- INSIDE VALUE");
        // if (snapshot.hasChildren()) {
        //   console.log("snapshot", snapshot)
          snapshot.forEach(function(childSnapshot) {
            if (childSnapshot.val().readStatus === false) {

              console.log("inside if ");
              addCounter();
            }
          });
        // }


      };
      /* this should return the list of the contact that the user previously had a chat with
      *  */
      const yourMobileNumber = reduxState.UserDetails.mobile;
      let usersList = [];
      const allList = [];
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
            .on("value", firebaseEventForValue);
          usersList.push({ "name": fullName, "phone": phoneNumber, "readStatus": readStatus });
        }
      }
      setUsers(usersList);
      // setReadStatus(true)
      // users.push({ "name": firstName, "phone": phoneNumber });
      // console.log("info", phoneNumber, firstName);

    }, []);
    console.log("this is the user name",users)
    const addNewContactToggle = () => {
      setIsContactsOpen(!isContactsOpen);
    };
    const addChatToggle = () => {
      setSelectedContact(null);
    };
    const addCounter = () => {
      const newCounter = counter + 1;
      setCounter(newCounter);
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
      setCounter(0);
    };
    const renderRow = ({ item }) => {
      // console.log("this is item.readStatus", item.readStatus);
      return (
        <View>
          <TouchableOpacity
            onPress={onNamePress.bind(this, item)}
            style={{ padding: 10, borderBottomColor: "#cccccc", borderBottomWidth: 1 }}>
            <Text style={{ fontSize: 20 }}>
              {item.name}
            </Text>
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
  }
