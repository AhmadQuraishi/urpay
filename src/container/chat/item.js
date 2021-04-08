// @flow
import * as React from "react";
import {
  View,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
  KeyboardAvoidingView,
} from "react-native";
import { AppStyles } from "../../App.style";
import { Button_Icon } from "../../components/Button.Icon";
import firebase from "firebase";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import style from "../requests.bulkRequest/style";
import database from '@react-native-firebase/database';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type Props = {
  selectedContact: string,
}

export const Chat_Item = (props: Props) => {
  const reduxState: ReducerTypes = useSelector(state => state);
  const mobileNumber = reduxState.UserDetails.mobile;
  const [textMessage, setTextMessage] = React.useState("");
  //need to include messageList state as array such as
  const [messageList, setMessageList] = React.useState([]);
  const [otherChat, setOtherChat]= React.useState("")
  const [readStatus, setReadStatus] = React.useState("")
  const dispatch = useDispatch();
  const flatList=React.useRef()
  // setOtherChat()
  const phone = props.selectedContact["phone"];
  console.log("this is props", props.selectedContact);
  console.log("this is props", props.selectedContact["phone"]);
  // if (props.selectedContact =="") {
  //   setOtherChat("00");
  //
  // }
  // else {
  //   setOtherChat(props.selectedContact);
  //
  // }
  // const messageList = React.useRef([]);

  // set the current user ref the another user that we want to message through a way
  // we can use ref(user phone number) for each user that start a conversation such as
  // firebase.database().ref(mobileNumber).child(anotherUserMobileNumber).on(set the value of the message)
  // this wi
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return (() => {
      dispatch(SetIsTabsShowing(true));
    });
  }, []);
  let { height, width } = Dimensions.get("window");
  React.useEffect(() => {

    // console.log("phone number", mobileNumber);
    // console.log("another user number", props.selectedContact);
    const dbValue = firebase.database()
      .ref("messages")
      .child(mobileNumber) //this is the current user phone
      .child(phone)
    dbValue.on("value", function(snapshot) {
      console.log(snapshot)
      snapshot.forEach(function(child) {
        console.log("this is the child ref",child.ref)
        child.ref.update({
          readStatus: true
        });
      });
    });

    // dbValue.once("value", function(snapshot) {
    //   console.log(snapshot)
    //   snapshot.forEach(function(child) {
    //     console.log("this is the child ref",child.ref)
    //     child.ref.update({
    //       readStatus: true
    //     });
    //   });
    // });
      //this is the person you chat with
    dbValue.on("child_added", value => { //this is when we add messages
        //this need to be change to the useState hooks
        // messageList.current = value.val();

        setMessageList(messageList =>[...messageList, value.val()]);
        // flatList.current.scrollToEnd()
      });




  }, [
]);
  //
  // const handleChange = ()=>{
  //   props.onChange(readStatus)
  // }
  // sending message to the other user including saving it to the database
  const sendMessage = async () => {
    //get the path to the message key to be able to update it in list of messages
    // for the sender and for the receiver.
    if (textMessage.length > 0) {
      let messageID = firebase.database()
        .ref("messages")
        .child(mobileNumber) //this is the current user phone
        .child(phone) //this is the person you chat with
        .push().key;
      let updates = {};
      let messageAnotherUser = {
        message: textMessage,
        time: firebase.database.ServerValue.TIMESTAMP,
        from: mobileNumber,
        readStatus: false,
      };
      let yourMessage = {
        message: textMessage,
        time: firebase.database.ServerValue.TIMESTAMP,
        from: mobileNumber,
        readStatus: true,
      };
      updates[
      "messages/" + mobileNumber + "/" + phone + "/" + messageID
        ] = yourMessage;
      updates[
      "messages/" + phone + "/" + mobileNumber + "/" + messageID
        ] = messageAnotherUser;
      firebase.database()
        .ref()
        .update(updates);
      setTextMessage("");

      // firebase.database()
      //   .ref("messages")
      //   .child(mobileNumber) //this is the current user phone
      //   .child(props.selectedContact).once("value", function(snapshot) {
      //   console.log(snapshot)
      //   snapshot.forEach(function(child) {
      //     console.log("this is the child ref",child.ref)
      //     child.ref.update({
      //       readStatus: true
      //     });
      //   });
      // });
    }

  };
  const convertTime = time => {
    let d = new Date(time);
    let c = new Date();
    let result = (d.getHours() < 10 ? "0" : "") + d.getHours() + ":";
    result += (d.getMinutes() < 10 ? "0" : "") + d.getMinutes();
    if (c.getDay() !== d.getDay()) {
      result = d.getDay() + " " + d.getMonth() + " " + result;
    }
    return result;
  };
  const renderRow = ({ item }) => {
    // if(item.readStatus == false){
    //   setMessageList()
    // }
    // item.readStatus = true
    // console.log("one item",item.readStatus)
    // console.log(item)
    return (

      <View
        style={{
          flexDirection: "row",
          width: "80%",
          alignSelf: item.from === mobileNumber ? "flex-end" : "flex-start",
          backgroundColor: item.from === mobileNumber ? "#00A398" : "#7cb342",
          borderRadius: 10,
          marginBottom: 10,
        }}>

        <Text style={{ color: "#fff", padding: 7, fontSize: 16 }}>
          {item.message}
        </Text>
        <Text style={{ color: "#eee", padding: 3, fontSize: 12 }}>
          {convertTime(item.time)}
        </Text>
      </View>


    );
  };

console.log("list message", messageList)
  return (
    <KeyboardAvoidingView
      behavior="height"
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F5FCFF",
      }}
    >
      <SafeAreaView>
        <FlatList
          ref={flatList}
          style={{ padding: 10, height: height * 0.8 }}
          data={messageList}
          renderItem={(renderRow)}
          keyExtractor={(item, index) => index.toString()}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginHorizontal: 5,
            // marginVertical:-20,
          }}>

          <TextInput
            style={{
              padding: 10,
              borderWidth: 2,
              borderColor: "#cccc",
              width: "80%",
              marginBottom: 7,
              borderRadius: 5,
              color: "#000000",
            }}
            value={textMessage}
            placeholder="Write a message"
            onChangeText={textMessage => setTextMessage(textMessage)}
          />
          <TouchableOpacity
            onPress={"sendMessage"}
            style={{ paddingBottom: 10, marginLeft: 5 }}>
            <Button_Icon style={style.addIcon} icon={"SendMessage"}
                         color={AppStyles.base_color_10} size={15}
                         onPress={sendMessage} />
            {/*<Button_Icon style={{ padding: 5 }} icon={"Chat"} size={25}*/}
            {/*             color={AppStyles.base_color_10}*/}
            {/*             onPress={""} />*/}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};



