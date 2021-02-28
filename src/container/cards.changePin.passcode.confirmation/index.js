// @flow
import * as React from "react";
import { View } from "react-native";
import API from "../../api";
import Passcode from "../../components/Passcode";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import type { APIResponseType, ConsumerOnBoardingResType, LoginResType } from "../../api/_types";
import { SetToast } from "../../redux/redux.actions/setToast";
import { LOGIN_STATUS, SetLoginStatus } from "../../redux/redux.actions/setLoginStatus";
import SetUserDetails from "../../redux/redux.actions/setUserDetails";
import AsyncStorage from "@react-native-community/async-storage";
import { Util } from "../../util";
import { SetLoginProcessDataAction } from "../../redux/redux.actions/loginProcessActions";
import i18n from "../../i18next/i18n";
import { useTranslation } from "react-i18next";
import { PrivateRoutes } from "../../routes/RoutesList";


type Props = {};
export const Change_PinCode_Passcode_Confirm = (props: Props) => {
  const { t, i18n } = useTranslation();
  const reduxState: ReducerTypes = useSelector(state => state);
  const dispatch = useDispatch();
  const [submitting, setSubmitting] = React.useState(false);


  const onSubmit = React.useCallback(async (passcode) => {


    return new Promise(async (resolve, reject) => {


      console.log("NEW BIN: ", reduxState.CardsFlow.newPinCode.newPinCode);
      console.log("NEW BIN: ", passcode);
      if (passcode !== reduxState.CardsFlow.newPinCode) {
        reject();
        dispatch(SetToast(t("authentication.messages.22"), "warning"));
        setSubmitting(false);
        return;
      }

      try {
        console.log({
          vPan: reduxState.CardsFlow.vPan,
          oldPin: reduxState.CardsFlow.oldPinCode,
          newPin: reduxState.CardsFlow.newPinCode,
          customerCode: reduxState.UserDetails.consumerId,
        });
        const response = await API.API_Calls.Cards.cardPinManage({
          vPan: reduxState.CardsFlow.vPan,
          oldPin: reduxState.CardsFlow.oldPinCode,
          newPin: reduxState.CardsFlow.newPinCode,
          customerCode: reduxState.UserDetails.consumerId,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
          setSubmitting(false);
          reject();
          return;
        } else {
          setSubmitting(true);

        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
        reject();
        setSubmitting(false);
        return;
      }
      // ________________________


    });
  }, []);


  const close = () => {
    props.navigation.goBack();
  };
  return (
    <View style={{ flex: 1 }}>
      <Passcode submitting={submitting} navigation={props.navigation} close={close}
                message={t("cards.messages.2")} onSubmit={onSubmit} route={props.route}
                title={t("cards.renterNewPincode")} />
    </View>
  );
};
