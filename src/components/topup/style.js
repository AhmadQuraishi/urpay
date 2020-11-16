import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
export const style = StyleSheet.create({
textinput:{
    position:"absolute",
    top:0,
    left:0,
    right:0,
    bottom:0,
    zIndex:-1},
    container:{
        height:"100%",
        width:"100%",
        alignItems:"center",
        backgroundColor:AppStyles.base_color_2,

    },
    row:{
        width:"100%",
    flexDirection:"row",
        paddingHorizontal:10,
        justifyContent: "space-between",


},
    cell:{flexDirection:"row",
        },
    currency:{

    },
    infoContainer:{
        paddingTop:20,
        backgroundColor: "white",
       flex:1,
        width:"100%"
    },

    text:{

    },
    money :{
    textAlign:"center",
        marginTop:20,


    },
    amount:{
    backgroundColor:AppStyles.body_bg_color_1
    },
    moneyContainer:{
        paddingTop:30,
        backgroundColor: "white",
        height: 150,
        width:"100%",

    },


})