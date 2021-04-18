import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const leftMargin = 20;
const style = StyleSheet.create({
card:{
   //flex:1,
    height:"75%",
    width:"50%",
    backgroundColor:AppStyles.supporting_color_2,
    borderRadius:20,
    padding:10,
    justifyContent:"flex-end",
    alignItems:"flex-start",
},
    sim:{

    },
    visa:{

    },
    icon:{

    },
    signature:{

    },
    cardNumber: {
        color: AppStyles.base_color_10,
        letterSpacing: 4,
        marginBottom: 2,


    },
    expires:{
        color: AppStyles.base_color_10,
        letterSpacing: 1,
        marginBottom: 2,
    },
    dateContainer: {
        flexDirection: "row",
        alignItems: "flex-end",
    },
    cardNumberContainer:{
        justifyContent:"flex-end",
        alignItems:"flex-start",
        // bottom:10,
    },
    cardHolderName:{

    },


})

export default style
