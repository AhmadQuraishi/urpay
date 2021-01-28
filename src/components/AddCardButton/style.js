import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const btHeight = 40;
const style = StyleSheet.create({
    mainContainer: {
        position:'relative',
       display:'flex',


        alignItems: 'center',
        justifyContent: 'center',
        width:  120,
        height:  70,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor:"grey",
        borderRadius:15,
    },
    text: {
        color:AppStyles.body_bg_color_1,
        fontSize:10,
    },
    circle:{
        padding:10,
       backgroundColor:AppStyles.primary_color_2,
        borderRadius: 50,

    }
});
export default style;
