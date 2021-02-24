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
import { Cards_CreditCard2 } from "../../components/Cards.CreditCard2";
import { Cards_Pockets } from "../cards.pockets";
import { AddCardButton } from "../../components/AddCardButton";
import { Cards_Details } from "../cards.details";


type Props = {
  cardStatus: string,
  availableBalance: string,
  cardType: string,
};

export const Cards_List = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  // const cardDetailsContext = React.useContext(CardDetailsContext);
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector(state => state);

  // React.useEffect(() => {
  //
  //   callAPI(props.cardInfo.cardNumber);
  // }, []);


  const callAPI = async (cardId) => {

  };


  return (

    <ScrollView contentContainerStyle={{ height: 200 * data.length }} showsVerticalScrollIndicator={false}
                ref={scrollRef}>
      {/*<View style={style.cardContainer}>*/}
      {
        animationListTransform.map((card, index) => {
            const cardInfo = data[index];
            const vPanCard = cardInfo.cardDetails.responseCardIdentifier.vPan;
            return (
              <>
                <TouchableOpacity onPress={() => moveCard(index, vPanCard)} disabled={disabled}>
                  <Animated.View style={{
                    opacity: animationListOpacity[index],
                    transform: card.getTranslateTransform(),
                    zIndex: 1,
                  }} key={index}>


                    <Cards_CreditCard2 type={"VISA"} cardNum={cardInfo.cardDetails.responseCardIdentifier.vPan}
                                       userName={cardInfo.cardDetails.embossingName}
                                       maskPan={cardInfo.cardDetails.responseCardIdentifier.maskedPan}
                                       style={style.cards} key={index}
                                       cardDetails={cardDetailsProp}
                                       onDetailsPress={navigateToDetails}
                    />

                    {cardDetails ? null : <Cards_Pockets availableBalance={cardInfo.cardDetails} />}

                  </Animated.View>
                  {/*{showDetails ? <Cards_Details vPan={cardInfo.cardDetails.responseCardIdentifier.vPan} /> : null}*/}
                </TouchableOpacity>
                {cardDetails ? null : <Cards_Pockets availableBalance={cardInfo.cardDetails} />}
              </>
            );
          },
        )
      }
      {
        cardDetails ? null :
          <View style={style.addButton}>
            <AddCardButton title={"Add New Card"} onPress={goBack} />
          </View>
      }
      {cardDetails ? <Cards_Details vPan={vPan} /> : null}
    </ScrollView>


  );
};
