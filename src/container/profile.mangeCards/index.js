//@flow

import React from "react";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { SetToast } from "../../redux/redux.actions/setToast";
import { useNavigation } from "@react-navigation/native";
import { Animated, Easing, View, I18nManager, TouchableOpacity, ScrollView } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { Util } from "../../util";
import { AppStyles } from "../../App.style";
import API from "../../api";
import style from "../../components/TopupProcess/style";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import { AppHeader } from "../../components/AppHeader";
import { useTranslation } from "react-i18next";
import { ActionSheet } from "../../components/ActionSheet";
import { CardRow } from "./cardRow";
import { Loader } from "../../components/Loader";
import { SliderModal } from "../../components/SliderModal";
import InputField from "../../components/inputFields/TextInputField";
import Button from "../../components/Button";

type Props = {}

export const MangeCards = (props: Props) => {
  const [loading, setLoading] = React.useState(false);
  const [savedCards, setSavedCards] = React.useState([]);
  const reduxState: ReducerTypes = useSelector(state => state);
  const [openModal, setOpenModal] = React.useState(false);
  const selectedCard =React.useRef(null)
  const [nickName, setNickName] = React.useState("");
  const modalRef = React.useRef();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  React.useEffect(() => {
    console.log("here is useEffect");
    getSavedList();
  }, []);


  const onAddCard = React.useCallback(() => {

  }, []);


  const getSavedList = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Payments.getConsumerSavedCard({
        consumerPartyId: reduxState.UserDetails.consumerId,
      });
      if (response.withError === true) {
        setLoading(false);
        return dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      }
      setSavedCards(response.body);
      setLoading(false);

    } catch (e) {
      setLoading(false);
      return dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));

    }
  };

  const createSavedCard = async (values) => {
    try {

      console.log("all values", values);
      const cardNumber = await Util.Functions.RSAEncryption(values.cardNumber);
      const date = values.expiry.split("/");

      const response = await API.API_Calls.Payments.createSavedCard({
        type: "Credit",
        isPrimary: values.isPrimary,
        cardAlias: values.cardAlias,
        cardNumber: cardNumber,
        expiryMonth: date[0],
        expiryYear: "20" + date[1],
      });
      if (response.withError === true) {
        return dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      }
      return dispatch(SetToast("card has been saved seccssfully", "success"));


    } catch (e) {
      return dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
    }


  };
  const setDefault =async(id,value) => {

      try {
        console.log("We got the value",value);
        setOpenModal(false);
        setLoading(true);
        selectedCard.current=id
        console.log("here is the id",selectedCard.current);
        const response = await API.API_Calls.Payments.updateSavedCard({
          isPrimary:value,
          savedCardId:selectedCard.current
        });
        if (response.withError === true) {
          selectedCard.current = null
          return dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));

        }
        selectedCard.current = null
        getSavedList()
        return dispatch(SetToast("card has been set primary", "success"));
      }



    catch (e) {
      setLoading(false);
      selectedCard.current = null

      dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
    }
  }
  const updateCardName =(id) => {

    selectedCard.current = id

    setOpenModal(true);
    console.log("here is fine the element id", selectedCard.current);
  }

  const updateCard = async() => {
    try {
      console.log("here is fine updateCard ",selectedCard.current);
      setOpenModal(false);
      setLoading(true);
      const response = await API.API_Calls.Payments.updateSavedCard({
        cardAlias:nickName,
        savedCardId:selectedCard.current
      });
      if (response.withError === true) {
        selectedCard.current = null

        return dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      }
      selectedCard.current = null

      getSavedList()
      return dispatch(SetToast("card has been updated seccssfully", "success"));

    } catch (e) {
      setLoading(false);
      selectedCard.current = null
      ;
      return dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
    }


  }

  const goBack = () => {
    props.navigation.goBack();
  };

  return (
    <View>
      <AppHeader headerText={t("profile.profile")}
                 leftIcon={{ icon: "Back", action: goBack }}
                 rightIcon={[{ icon: "Plus", action: onAddCard }]}
      />

      {
        loading && <Loader visible={true} />
      }
      <ScrollView contentContainerStyle={{ paddingHorizontal: 10 }}>
        {savedCards.map((element, index) =>
          <CardRow element={element} updateCardName={updateCardName} setDefault={setDefault} />,
        )}
      </ScrollView>
      {openModal && <SliderModal ref={modalRef} onClose={()=>modalRef.current.onClose()} bgColor={AppStyles.base_color_10}
                                 isModal={false}
                                 heightSizes={[500]} selectedHeightIndex={1}>
        <View style={{ justifyContent: "space-between" ,paddingTop:30,paddingHorizontal:20}}>
          <InputField
            name={"nickName"}
            label={"Nick Name"}
            value={nickName}
            styleType={1}
            placeholder={"Nick Name"}
            onChange={(value)=>setNickName(value)}
            type={"text"}
            maxLength={15} />

          <Button label={"Submit"} action={updateCard} type={"primary"}
                  style={{ marginTop:30 }} />
        </View>
      </SliderModal>}

    </View>
  );
};
