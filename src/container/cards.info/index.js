// @flow
import * as React from "react";
import { StyleSheet, View, ScrollView, Animated, TouchableOpacity, Clipboard, Dimensions } from "react-native";
import { useTranslation } from "react-i18next";
import style from "./style";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { Util } from "../../util";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { AppStyles } from "../../App.style";
import { AddCardButton } from "../../components/AddCardButton";
import Card from "../../components/Card";
import Icon from "../../components/Icons";
import { CardDetailsContext } from "../cards";
import { SliderModal } from "../../components/SliderModal";
import Passcode from "../../components/Passcode";
import { PrivateRoutes } from "../../routes/RoutesList";
import CustomToast from "../../components/customToast";
import Text from "../../components/Text";


type Props = {
  close: ()=>void,
  cardInfo: { cardName: string, cardNumber: string, expirationDate: string, cvv: string },
};

export const Cards_Info = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  // const cardDetailsContext = React.useContext(CardDetailsContext);
  const [data, setData] = React.useState<{ name: string, cardNumber: string, expiryDate: string, cvv: string }>(null);
  const reduxState: ReducerTypes = useSelector(state => state);
  const [passed, setPassed] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const isPasscodePassed = React.useRef(false);
  const height = Dimensions.get("window").height;
  const passcodeRef = React.useRef();
  const detailsRef = React.useRef();


  React.useEffect(() => {
    callAPI(props.cardInfo.cardNumber);
  }, []);


  const callAPI = async (cardId) => {
    try {
      const randomKey = Util.Functions.GenerateRandomKey(16);
      const encryptedData = await Util.Functions.RSAEncryption(randomKey.base64Key, "cardsEncryption");
      API.setHeaderData({ cardEncryption: encryptedData });
      const response = await API.API_Calls.Cards.getCardsEmbossingInfo({
        vpan: cardId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      } else {
        let obj = {};
        for (const val in response.body) {
          if (!response.body[val]) {
            continue;
          }
          console.log("---->", val, Util.Functions.DecryptCardInformation(response.body[val], randomKey.key));
          obj[val] = Util.Functions.DecryptCardInformation(response.body[val], randomKey.key);

        }
        setData(obj);
      }
    } catch (e) {
      if (e?.errorCode === "E430063") {
        if (data === null) {
          setData([]);
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
      }
    }
  };
  const onSubmit = React.useCallback(async (passcode) => {
    return new Promise(async (resolve, reject) => {
      setSubmitting(true);
      console.log("reduxState.UserDetails.consumerId");
      console.log(reduxState.UserDetails.consumerId);
      try {
        console.log(reduxState.UserDetails.consumerId);
        let consumerCode = await API.API_Calls.Authentication.consumerPrivilege({
          password: passcode,
          userName: reduxState.UserDetails.poiNumber,
        });

        if (consumerCode.withError === true) {

          dispatch(SetToast(API.getErrorMessage(consumerCode.errorCode), "danger"));
          reject();
          setSubmitting(false);
          isPasscodePassed.current = false;
          return;
        } else {
          isPasscodePassed.current = true;
          setSubmitting(false);
          otpClose();
        }
      } catch (e) {
        console.log("Parent catch");
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
        setSubmitting(false);
        isPasscodePassed.current = false;
        reject();
      }

    });
  }, []);

  const close = () => {
    passcodeRef.current.onClose();
  };

  const otpClose = () => {
    passcodeRef.current.onClose();
  };

  const onOTPClosed = () => {
    console.log("---", isPasscodePassed.current);
    if (isPasscodePassed.current === true) {
      setTimeout(() => {
        setPassed(true);
      }, 1000);

    } else {
      setPassed(null);
    }
  };


  console.log("PASSED ", passed, data);
  if (passed === null) {
    return null;
  }
  return (
    <>
      <SliderModal closeOnClickOutside={true} showClose={true} ref={detailsRef} heightSizes={[400]} blurBG={0}
                   bgColor={"#333333"} selectedHeightIndex={1} isModal={true}
                   closeIconColor={"white"}
                   bgOpacity={1} onClose={props.onStateChange} animationType={"slide"}>
        {data ? <View style={style.tapAndPay}>
          <View />
          <Text style={style.tapAndPayText}>{t("general.cardHolderName")}</Text>
          <Text style={style.apiText}>{props.cardInfo.cardName}</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View>
              <Text style={style.tapAndPayText}>{t("general.cardNumber")}</Text>
              <Text style={style.apiNumber}>{data.clearPan}</Text>
            </View>
            <Icon name={"Copy"} width={20} height={20} fill={AppStyles.base_color_10}
                  onPress={() => Clipboard.setString(data.clearPan)} />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View><Text style={style.tapAndPayText}>{t("general.expirationDate")}</Text>
              <Text
                style={style.apiText}>{new Date(props.cardInfo.expirationDate).getMonth() + 1}/{new Date(props.cardInfo.expirationDate).getFullYear()}</Text>
            </View>

            <View><Text style={style.tapAndPayText}>{t("general.cvv")}</Text>
              <Text style={style.apiText}>{data.cvv2}</Text>
            </View>
            {data ? console.log(data) : null}
          </View>
        </View> : null}
      </SliderModal>


    </>
    // title: string,
    //   message: string,
    //   submitting: boolean,
    //   onSubmit: (code: string)=>void,
    //   close: ()=>void,
    //   forgotPasswordVisable:boolean,
    //   forgotPasswordAction:()=>void

  );
};



