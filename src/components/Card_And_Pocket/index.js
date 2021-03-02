import { Cards_CreditCard2 } from "../Cards.CreditCard2";
import style from "../../container/cards/style";
import { Cards_Pockets } from "../../container/cards.pockets";
import { Animated } from "react-native";


export const Card_And_Pocket = () => {
  return (<>
      <Cards_CreditCard2 type={"VISA"}
                         cardNum={cardInfo.cardDetails.responseCardIdentifier.vPan}
                         userName={cardInfo.cardDetails.embossingName}
                         maskPan={cardInfo.cardDetails.responseCardIdentifier.maskedPan}
                         style={style.cards} key={index}
                         cardDetails={cardDetailsProp}
                         onDetailsPress={navigateToDetails}
      />

      {cardDetails ? null :
        <Cards_Pockets availableBalance={cardInfo.cardDetails} />}
    </>
  );
};
