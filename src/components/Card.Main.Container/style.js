import {StyleSheet, I18nManager} from 'react-native';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import { Dimensions } from 'react-native';



const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const style = StyleSheet.create({

    mainContainer:{
    // margin:5,
       // padding:"3%",
        borderRadius:18,
       height:`${(150/windowHeight)*100}%`,
        width:`${(230/windowWidth)*100}%`,
        backgroundColor:"#787E8C",
        justifyContent:"space-evenly",
      //alignItems:"center",
    },
    topRow:{
        margin:5,
        padding:"3%",
        color: "#FFFFFF",
        flexDirection:"row",
       justifyContent:"space-between",
       // alignItems:"baseline",
        fontSize:14,
        fontWeight: "700",


    },
    topRow1:{
        margin:5,

        color: "#FFFFFF",
        flexDirection:"row",
        justifyContent:"space-between",
        // alignItems:"baseline",
        fontSize:14,
        fontWeight: "700",
    },
    topRow2:{
        margin:5,
        fontStyle:"normal",
        fontWeight:"normal",
        flexDirection:"row",
        justifyContent:"space-between",
        // alignItems:"baseline",
        fontSize:14,
        color: "#FFFFFF",
        opacity: 0.5,

    },
    bottomRow:{
        margin:5,
        padding:"3%",
        flexDirection:"row",
      justifyContent:"space-between",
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
    },
    shape:{

},
    iconAction:{

    },
    line1:{
        height:`${(40/windowHeight)*100}%`,
        width:`${(80/windowWidth)*100}%`,
        backgroundColor:"#FFFFFF",
        opacity: 0.2,
        marginBottom:10,
        borderTopRightRadius:10,
        borderBottomRightRadius:10,


    },
    line2:{
        height:`${(40/windowHeight)*100}%`,
        width:`${(120/windowWidth)*100}%`,
        backgroundColor:"#FFFFFF",
        opacity: 0.2,
        borderTopRightRadius:10,
        borderBottomRightRadius:10,

    }
});

export default style;
