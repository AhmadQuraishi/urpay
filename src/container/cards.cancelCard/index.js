import * as React from "react";
import { View } from "react-native";
import Passcode from "../../components/Passcode";
import { Loader } from "../../components/Loader";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { SetLoginProcessDataAction } from "../../redux/redux.actions/loginProcessActions";
import { Util } from "../../util";
import { useTranslation } from "react-i18next";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { PrivateRoutes, PublicRoutes } from "../../routes/RoutesList";


export const Card_Cancel = (props: Props) => {


  return (
    <View style={{ flex: 1 }}>


    </View>
  );
};
