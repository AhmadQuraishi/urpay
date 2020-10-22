import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.bg_color_1,
    },
    topText: {
        marginTop: 10,
        marginBottom: 20,
        fontSize: Util.Functions.FontSize(12),
        color: AppStyles.font_dark,
        fontWeight: "500"
    },
    cardContainer: {
        width: '100%',
        height: 80,
        padding:20,
        marginBottom: 10,
        justifyContent:'center',
        backgroundColor: AppStyles.card_bg_color,
        borderRadius: AppStyles.card_border_radius,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 1,
    },
    header:{
        fontSize: Util.Functions.FontSize(11),
        color: AppStyles.font_colored,
        fontWeight: "500"
    },
    description:{
        fontSize: Util.Functions.FontSize(9.5),
        color: AppStyles.font_light,
        marginTop: 5
    },
    iconContainer:{
        flexDirection:'row',
        position:'absolute',
        right:20,
        top:10
    }
});
export default style;
