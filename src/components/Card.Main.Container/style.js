import {StyleSheet, I18nManager} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import { Dimensions } from 'react-native';



const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const style = StyleSheet.create({

    mainContainer:{
        padding:"5%",
        borderRadius:AppStyles.card_border_radius,
       height:"35%",
        width:"75%",
        backgroundColor:"grey",
        justifyContent:"space-around",
      //alignItems:"center",
    },
    topRow:{
        color: "#FFFFFF",
        flexDirection:"row",
       justifyContent:"space-between",
       // alignItems:"baseline",
        fontSize:14,
        fontWeight: "700",


    },
    bottomRow:{
        flexDirection:"row",
       // justifyContent:"space-between",
       // alignItems:"space-between",
},
    currencyCode:{
        flexDirection:"row",


    },
    currency:{
        fontSize:12,
        color: "#FFFFFF",
        opacity: 0.5,


    },
    amount:{
        fontSize:24,
        color: "#FFFFFF",
        textAlign:"right",
        fontWeight: "600",
        marginHorizontal: 2,
    }
});

export default style;
