// @flow
import * as React from "react";
import { Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions } from "react-native";
import { useTranslation } from "react-i18next";
import style from "./style";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { Util } from "../../util";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { AppStyles } from "../../App.style";
import Toast from "../../redux/redux.reducers/toasts";

type Props = {};

export const Cards_Details = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector(state => state);


  React.useEffect(() => {
    callAPIDetails(props.vPan)
  }, []);


  const callAPIDetails = async (vPan) => {
    try {
      console.log("BEFORE CALL __________________")
      const response = await API.API_Calls.Cards.getCardsDetails({

          cardId:vPan,
          customerCode: reduxState.UserDetails.consumerId });

      console.log("response__________________")
      if (response.withError === true) {
        console.log("ERROR CALL 1 __________________")

        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      } else {
        console.log("ERROR CALL 2 __________________")
        const newData = Util.Functions.SortSectionListOnTitle( data, response.body);
        setData(newData);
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

  const startAnimation = (lengthOfAnimation: number) => {
    const transformArray = [];
    const opacityArray = [];
    const transformArray2 = [];
    const opacityArray2 = [];
    const xSize = 0;
    let ySize = 100;
    for (let x = 0; x < lengthOfAnimation; x++) {
      transformArray.push(new Animated.ValueXY({ x: 0, y: 0 }));
      opacityArray.push(new Animated.Value(0));
    }
    for (let x = 0; x < lengthOfAnimation; x++) {
      transformArray2.push(
        Animated.spring(transformArray[x], {
          toValue: { x: xSize, y: ySize },
          // duration: 1500,
          useNativeDriver: true,
        }));
      opacityArray2.push(
        Animated.spring(opacityArray[x], {
          toValue: 1,
          // duration: 1000,
          useNativeDriver: true,
        }));
      ySize = ySize + 175;
    }
    setAnimationListTransform(transformArray);
    setAnimationListOpacity(opacityArray);
    Animated.parallel(transformArray2).start();
    Animated.parallel(opacityArray2).start();
  };







  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      {props.status?<View style={style.columnOne}>
        <View style={[style.itemContainer]}>
          <Text size={3} weight={"regular"}
                style={{ color: AppStyles.base_color_10, marginBottom: 3 }}>
            {"item?.key1"}
          </Text>
          <Text size={4} weight={"bold"}
                style={{ color: AppStyles.base_color_10 }}>
            {"item?.value1 || '---'"}
          </Text>
        </View>
      </View>:
        <View>
          {/*//indicator line that shows the activation journey*/}
<Text>{"_______JJJJJJJ_______"}</Text>
        </View>





      }
    </View>
  );
};



