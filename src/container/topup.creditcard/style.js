import {StyleSheet, Dimensions} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        height:'100%',
        backgroundColor: AppStyles.header_bg_color_1,
    },
    contentContainer:{
        height:Dimensions.get('window').height,
    },
    smallText:{
        fontSize:Util.Functions.FontSize(9),
        fontWeight:"300",
        marginBottom:5
    },
    bigText:{
        color:AppStyles.font_colored,
        fontWeight:"700",
        fontSize: Util.Functions.FontSize(15)
    },
    currencyText:{
        color:AppStyles.font_light,
    },
    cardOne: {
        marginTop:20,
        backgroundColor: AppStyles.card_bg_color,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        padding:20,
        width:'100%',
        paddingBottom:50,
        flexDirection:'row',
        justifyContent:'space-between'

    },
    cardTwo:{
        marginTop:-30,
        backgroundColor: AppStyles.bg_color_1,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        padding:20,
        width:'100%',
        height:'100%',
    },
    limitMessage:{
        marginTop:10,
        color:AppStyles.font_light,
        textAlign:'center',
        fontSize:Util.Functions.FontSize(9),
        fontWeight:"300",
        marginBottom:5
    },
    limitAmount:{
        textAlign: 'center',
        color:AppStyles.font_dark,
        fontWeight:"500",
        fontSize: Util.Functions.FontSize(10)
    },
    submitButt:{
        marginTop:50,
        alignSelf:'center',
        width:'100%',
    }
});
export default style;
