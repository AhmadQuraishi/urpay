import {Dimensions, StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const style = StyleSheet.create({
    mainContainer:{
backgroundColor:AppStyles.primary_color_4,
        borderRadius:18,
        alignItems:"center",
        justifyContent:"center",

        padding:10,
        width:(104/375)*windowWidth-5,


    },
    info:{
        paddingBottom:10,
        paddingTop:10,
        alignItems: "center",
    },
        name:{
            fontStyle: "normal",
            fontWeight: "bold",
            lineHeight: 16,
            alignContent:"center",



},
    status:{
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: 22,
        alignContent:"center",
        color:AppStyles.secondary_color_5,

    },
    amount:{
        fontStyle: "normal",
        fontWeight: "bold",
        lineHeight: 16,
        alignContent:"center",
        },
    currency:{
        fontStyle: "normal",
        fontWeight: "normal",
        lineHeight: 16,
        alignContent:"center",

        color:AppStyles.secondary_color_5,
    },
    amountSection:{
        flexDirection:"row",


    }
});

export default style;
