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
  const reduxState: ReducerTypes = useSelector(state => state);
  const [selectedContact, setSelectedContact] = React.useState(null);
  const contactsListRef = React.useRef();
  const [isContactsOpen, setIsContactsOpen] = React.useState(false);
  const [users, setUsers] = React.useState([]);
  const usersList = [];
  React.useEffect(() => {
    allUserList();
    setTimeout(() => setUsers(usersList), 5000);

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
  };
  const allUserList = async () => {
    return new Promise(async (resolve, reject) => {
      try {
        let numberX;
        /* this should return the list of the contact that the user previously had a chat with
        *  */
        const yourMobileNumber = reduxState.UserDetails.mobile;
        const previousChat = firebase.database()
          .ref("messages");
        previousChat.child(yourMobileNumber).on("value", async function(snapshot) {
          //todo optimization
          snapshot.forEach(element => {
            let userObject = {};
            const newUser = _.find(reduxState.ContactsList, function(o) {
              return o.mobile === element.key;
            });
            if (newUser == undefined) {
              userObject.name = element.key;
            } else {
              userObject.name = newUser.fullName;
            }
            userObject.mobile = element.key;
            let unread = 0;
            element.forEach(innerElement => {
              if (innerElement.val()["readStatus"] === false) {
                unread++;
              }
            });
            userObject.counter = unread;
            getLastMessage(element.ref, userObject);
          });
        });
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
      usersList.push(userObject);
    } catch (e) {
      console.log(e);
    }
  };
  const addNewContactToggle = () => {
    setIsContactsOpen(!isContactsOpen);
  };
  const goBack = React.useCallback(() => {
    props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]});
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
        <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_4}>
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
