// @flow
import * as React from "react";
import { Animated, View, Easing } from "react-native";
import style from "./sectionsContainer.style";
import { TopupOptions_CardHeader } from "./cardHeader";
import { TopupOptions_AmountSection } from "./amtSection";
import { TopupOptions_Types, topupOptionsList } from "./types";
import type { TopupOptionsContextType } from "./index.type";
import { TopupOptionsContext } from "./index";
import { Util } from "../../util";
import { MyIBANDetails } from "../../components/MyIBANDetails";
import { Topup_ApplePay } from "../topup.applePay";
import { Topup_Cards } from "../topup.cards";

type Props = {};
export const ToupOptions_SectionsContainer = (props: Props): * => {
  const TopupOptionsContextState: TopupOptionsContextType = React.useContext<TopupOptionsContextType>(TopupOptionsContext);
  const animation1Ref = React.useRef(new Animated.Value(0)).current;
  const animation2Ref = React.useRef(new Animated.Value(0)).current;
  const [showContent, setShowContent] = React.useState(false);
  const firstLoad = React.useRef(true);
  const padding = React.useRef(10).current;

  React.useEffect(() => {
    switch (TopupOptionsContextState.topupOptions.selectedTopupOption) {
      case topupOptionsList.BANK_TRANSFER:
      case topupOptionsList.CARDS:
        Animated.timing(animation1Ref, {
          toValue: 1,
          duration: 250,
          easing: Easing.elastic(1),
          useNativeDriver: true,
        }).start(() => {
          Util.Functions.LayoutAnimation("spring");
          setShowContent(true);
        });
        break;
      case topupOptionsList.APPLE_PAY:
        Animated.timing(animation1Ref, {
          toValue: 1,
          duration: 250,
          easing: Easing.elastic(1),
          useNativeDriver: true,
        }).start(() => {
          Util.Functions.LayoutAnimation("spring");
          setShowContent(true);
        });
    }
  }, [TopupOptionsContextState.topupOptions.selectedTopupOption]);

  const onClose = () => {
    Util.Functions.LayoutAnimation("spring");
    setShowContent(false);
    Animated.parallel(
      [
        Animated.timing(animation1Ref, {
          toValue: 0,
          duration: 250,
          easing: Easing.elastic(1),
          useNativeDriver: true,
        }),
        // Animated.timing(animation1Ref, {
        //     toValue: 0,
        //     duration: 250,
        //     easing: Easing.elastic(1),
        //     useNativeDriver: true,
        // }),
      ],
    ).start(() => {
      TopupOptionsContextState.amt.current = 0;
      TopupOptionsContextState.topupOptions.setSelectedTopupOption(null);
    });
    const getTxnType = (cardNumber: string) => {
      const type = Util.Functions.GetCreditCardType(cardNumber);
      switch (type) {
        case Util.Constants.CREDIT_CARD_TYPES.MADA:
          return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA);
        case Util.Constants.CREDIT_CARD_TYPES.VISA:
          return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA);
        case Util.Constants.CREDIT_CARD_TYPES.MASTER:
          return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER);
        default:
          return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA);
      }
    };
  };
  const validateTransaction=()=>{

  }
  const insiatePayment=()=>{}
  const conformPayment =()=>{

  }

  return (
    <View style={{width:Util.Functions.GetDeviceDimensions().width*5}}>
      <TopupOptions_CardHeader />
      <Animated.View style={[style.animationContainer, {
        transform: [{
          translateX: animation1Ref.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -Util.Functions.GetDeviceDimensions().width],
          }),
        }],
      }]}>
        <View style={[style.mainContainer, { paddingHorizontal: TopupOptionsContextState.paddingHorizontal }]}>
          {
            showContent === false &&
            <>
              <TopupOptions_AmountSection />
              <TopupOptions_Types />
            </>
          }
        </View>
        <View style={[{ paddingHorizontal: TopupOptionsContextState.paddingHorizontal }]}>
          {
            TopupOptionsContextState.topupOptions.selectedTopupOption === topupOptionsList.BANK_TRANSFER &&
            <View style={style.mainContainer}>
              <MyIBANDetails onClose={onClose} />
            </View>
          }
          {
            TopupOptionsContextState.topupOptions.selectedTopupOption === topupOptionsList.APPLE_PAY &&
            <View style={style.mainContainer}>
              <Topup_ApplePay onClose={onClose} />
            </View>
          }
          {
            TopupOptionsContextState.topupOptions.selectedTopupOption === topupOptionsList.CARDS &&
            <View >
              <Topup_Cards onClose={onClose} />
            </View>
          }
        </View>
      </Animated.View>
    </View>
  );
};
