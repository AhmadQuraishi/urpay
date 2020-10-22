import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'column',
        width: "100%",
        padding:10,
        backgroundColor: AppStyles.card_bg_color,
        borderRadius:AppStyles.card_border_radius,
        marginTop:20,
        overflow:'hidden',
    },
    headerContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center',
        marginBottom:5
    },
    headerText:{
        marginLeft:5,
        fontSize:Util.Functions.FontSize(10),
        color:AppStyles.font_dark,
    },
    levelText:{
        fontSize:Util.Functions.FontSize(8),
        color:AppStyles.font_colored,
        fontWeight:"700"
    },
    lightText:{
        fontSize:Util.Functions.FontSize(9),
        color:AppStyles.font_light,
        marginBottom: 3
    }
})

export default style
