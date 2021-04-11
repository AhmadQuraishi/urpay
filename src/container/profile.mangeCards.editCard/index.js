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
import { Form } from "../../components/Form";
import FormBody from "../../components/FormBody";
import { Cards_CreditCard } from "../../components/Cards.CreditCard";
import { Field } from "formik";
import InputField from "../../components/inputFields/TextInputField";
import Switcher from "../../components/inputFields/Switcher";
import Button from "../../components/Button";
import PageContainer from "../../components/PageContainer";

type Props = {}
export const Mange_Card_Details = (props: Props) => {
  const [loading, setLoading] = React.useState(false);
  const [savedCards, setSavedCards] = React.useState([]);
  const [initialValues, setInitialValues] = React.useState({});
  const [saveCard,setSaveCard]=React.useState(false)
  const reduxState: ReducerTypes = useSelector(state => state);

  const dispatch = useDispatch();
  const { t } = useTranslation();
  React.useEffect(() => {

    if (props?.route?.prams?.initialValues) {
      setSaveCard(true)
      setInitialValues(props.route.prams.initialValues);
    } else {
      setInitialValues({
        cardHolderName: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
        cardAlias: "",
        isPrimary: false,
        saveCard: saveCard});
    }
  }, []);
  const remove = async () => {
    try {
      const response = await API.API_Calls.Payments.deleteSavedCard({
        consumerId: reduxState.UserDetails.consumerId,
        savedCardId: props.route.prams.cardId,

      });
      if (response.withError === true) {

        return dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      }
      return dispatch(SetToast("the chad has been deleted", "success"));
      await getSavedList();
    } catch (e) {
      return dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));

    }
  };
  const cardRemoveAlert =() => {
    Util.Functions.Alert("Remove card", ` Are you sure yuo want to remove ${card.cardAlias} ?`, "0", "Yes", "Cancel", (id, isSuccess) => {
      if (isSuccess === true) {
        removeCard();
      }
    });
  };
const update =React.useCallback(()=>{
console.log("inUpdate")

},[])

  return (
    <PageContainer withPadding={false}>
      <AppHeader headerText={t("topUp.addNewCard")} rightIcon={[{ icon: "Cancel", action: props.close }]} />

      <Form initialValues={{
        cardHolderName: "",
        cardNumber: "",
        expiry: "",
        cvv: "",
        cardAlias: "",
        isPrimary: false,
        saveCard: saveCard,
      }} onSubmit={onSubmit} validateSchema={Util.FormValidations.addCard}>
        {
          ({ handleSubmit, isSubmitting, values, setFieldValue }) => {
            return (
              <FormBody handleKeyboard={true}>
                <Cards_CreditCard cardNum={values.cardNumber || "XXXXXXXXXXXXXXXX"}
                                  userName={values.cardHolderName || "ABCD"} />
                <View style={{ flex: 1, marginTop: 15, paddingBottom: 100 }}>
                  <Field name={"cardHolderName"}
                         component={InputField}
                         blurOnSubmit={false}
                         label={"Cardholder Name"}
                         nextAutoSelectedRef={refsList.cardName}
                         placeholder={"Please Enter"}
                         style={{ marginBottom: 10 }} />
                  <Field forwardRef={refsList.cardName}
                         name={"cardNumber"}
                         component={InputField}
                         label={"Cardholder Number"}
                         blurOnSubmit={false}
                         nextAutoSelectedRef={refsList.expiry}
                         placeholder={"XXXX XXXX XXXX XXXX"}
                         style={{ marginBottom: 10 }}
                         keyboardType={"number-pad"} maxLength={16} />
                  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Field forwardRef={refsList.expiry}
                           name={"expiry"}
                           component={InputField}
                           label={"Expiry Date"}
                           blurOnSubmit={false}
                           nextAutoSelectedRef={refsList.cvv}
                           fieldFormatter={expiryDateFormatter}
                           maxLength={5}
                           placeholder={"MM / YY"}
                           keyboardType={"numeric"}
                           style={{ marginBottom: 10, flex: 1.5, marginRight: 5 }} />
                    <Field forwardRef={refsList.cvv}
                           name={"cvv"}
                           component={InputField}
                           label={"CVV"}
                           keyboardType={"numeric"}
                           maxLength={4}
                           placeholder={"XXX"}
                           style={{ marginBottom: 10, flex: 1 }} />
                  </View>
                  <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Text size={6} weight={"light"} style={[style.label]}>save this card</Text>
                    <Switcher
                      value={saveCard}
                      upperFunction={(value) => {
                        setSaveCard(value);
                      }}
                    />
                  </View>
                  {saveCard && <Field forwardRef={refsList.cardAlias}
                                      name={"cardAlias"}
                                      component={InputField}
                                      label={"Nik Name"}
                                      disabled={!saveCard}
                                      blurOnSubmit={false}
                                      placeholder={"NikName"}
                                      style={{ marginBottom: 10 }}
                                      maxLength={16} />}
                  {saveCard && <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Text size={6} weight={"light"} style={[style.label]}>set it as Primary cards</Text>
                    <Switcher
                      disabled={!saveCard}
                      value={values.isPrimary}
                      upperFunction={(value) => {
                        console.log("here is the value ", value);
                        setFieldValue("isPrimary", value);
                      }}
                    />
                  </View>}
                  {saveCard ?
                    <Button label={"Submit"} action={handleSubmit} type={"primary"}
                            style={{ marginTop: 30, marginBottom: 30 }} /> :
                    <View style={{ flexDirection: "row" }}>
                      <Button label={"Update"} action={update} type={"primary"}
                              style={{ marginTop: 30, marginBottom: 30 }} />
                      <Button label={"Delete"} action={cardRemoveAlert} type={"primary"}
                              style={{ marginTop: 30, marginBottom: 30 }} />
                    </View>
                  }
                  <View style={{ flex: 1 }} />
                </View>


              </FormBody>
            );
          }
        }
      </Form>

    </PageContainer>

  );
};
