import {StyleSheet, Dimensions} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        height:'100%',
        backgroundColor: AppStyles.body_bg_color_1,
    },
    contentContainer:{
        height:Dimensions.get('window').height,
    },
    smallText:{
        marginBottom:5
    },
    bigText:{
        color:AppStyles.primary_color_2,
        fontSize:Util.Functions.FontSize(10),
    },
    currencyText:{
        color:AppStyles.base_color_6,
    },
    cardOne: {
        marginTop:20,
        backgroundColor: AppStyles.body_bg_color_5,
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
        backgroundColor: AppStyles.body_bg_color_4,
        borderTopRightRadius: 15,
        borderTopLeftRadius: 15,
        padding:20,
        width:'100%',
        height:'100%',
    },
    limitMessage:{
        marginTop:10,
        color:AppStyles.base_color_4,
        textAlign:'center',
        marginBottom:5
    },
    limitAmount:{
        textAlign: 'center',
        color:AppStyles.base_color_2,
    },
    submitButt:{
        marginTop:50,
        alignSelf:'center',
        width:'100%',
    }
});
export default style;
