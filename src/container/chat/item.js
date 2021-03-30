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
import { useSelector } from "react-redux";
import style from "../requests.bulkRequest/style";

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
  console.log("this is props", props.selectedContact);
  // if (props.selectedContact == "Abdullah") {
  //   setOtherChat("00966548872403");
  //
  // }
  // if (props.selectedContact == "Ali") {
  //   setOtherChat("00996545330708");
  //
  // }
  // const messageList = React.useRef([]);

  // set the current user ref the another user that we want to message through a way
  // we can use ref(user phone number) for each user that start a conversation such as
  // firebase.database().ref(mobileNumber).child(anotherUserMobileNumber).on(set the value of the message)
  // this wi
  let { height, width } = Dimensions.get("window");
  React.useEffect(() => {
    console.log("phone number", mobileNumber);
    console.log("another user number", props.selectedContact);
    firebase
      .database()
      .ref("messages")
      // .child(mobileNumber) //this is the current user phone
      // .child(props.selectedContacts) //this is the person you chat with
      .child("00966548872403") //this is the current user phone
      .child("00996545330708") //this is the person you chat with
      .on("child_added", value => { //this is when we add messages
        //this need to be change to the useState hooks
        // messageList.current = value.val();
        setMessageList(messageList => [...messageList, value.val()]);
        // this.setState(prevState => {
        //   return {
        //     messageList: [...prevState.messageList, value.val()],
        //   };
        // });
      });

  }, []);
  //
  // sending message to the other user including saving it to the database
  const sendMessage = async () => {
    //get the path to the message key to be able to update it in list of messages
    // for the sender and for the receiver.
    if (textMessage.length > 0) {
      console.log("this is mobileNumber", mobileNumber);
      console.log("this is ", otherChat);
      let messageID = firebase.database()
        .ref("messages")
        .child("00996545330708") //this is the current user phone
        .child("00966548872403") //this is the person you chat with
        .push().key;
      let updates = {};
      let message = {
        message: textMessage,
        time: firebase.database.ServerValue.TIMESTAMP,
        from: mobileNumber,
      };
      updates[
      "messages/" + "00996545330708" + "/" + "00966548872403" + "/" + messageID
        ] = message;
      updates[
      "messages/" + "00966548872403" + "/" + "00996545330708" + "/" + messageID
        ] = message;
      firebase
        .database()
        .ref()
        .update(updates);
      setTextMessage("");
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
    // console.log(item)
    return (
      <View
        style={{
          flexDirection: "row",
          width: "80%",
          alignSelf: item.from === "00966548872403" ? "flex-end" : "flex-start",
          backgroundColor: item.from === "00966548872403" ? "#00A398" : "#7cb342",
          // alignSelf: 'flex-end',
          // backgroundColor: '#7cb342',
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
          style={{ padding: 10, height: height * 0.3 }}
          data={messageList}
          renderItem={renderRow}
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
              padding: 20,
              borderWidth: 2,
              borderColor: "#cccc",
              width: "80%",
              marginBottom: 7,
              borderRadius: 5,
              color: "#000000",
            }}
            value={textMessage}
            placeholder="type message here..."
            onChangeText={textMessage => setTextMessage(textMessage)}
          />
          <TouchableOpacity
            onPress={"sendMessage"}
            style={{ paddingBottom: 10, marginLeft: 5 }}>
            <Button_Icon style={style.addIcon} icon={"Plus"}
                         color={AppStyles.base_color_10} size={15}
                         onPress={sendMessage} />
            {/*<Button_Icon style={{ padding: 5 }} icon={"Chat"} size={25}*/}
            {/*             color={AppStyles.base_color_10}*/}
            {/*             onPress={""} />*/}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      <Text>Hello</Text>
      <Text>Hello</Text>
    </KeyboardAvoidingView>
  );
};
{/*<TouchableOpacity*/
}
{/*  onPress={this.sendMessage}*/
}
{/*  style={{paddingBottom: 10, marginLeft: 5}}>*/
}
{/*  <Image*/
}
{/*    source={require('../images/send-button.png')}*/
}
{/*    style={{width: 20, height: 20, marginRight: 5, marginLeft: 5}}*/
}
{/*  />*/
}
{/*</TouchableOpacity>*/
}


