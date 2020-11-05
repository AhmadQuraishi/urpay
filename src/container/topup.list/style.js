import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.body_bg_color_1,
    },
    topText: {
        marginTop: 10,
        marginBottom: 20,
        color: AppStyles.content_text_color_1,
        fontWeight: "500"
    },
    cardContainer: {
        width: '100%',
        height: 80,
        padding:20,
        marginBottom: 10,
        justifyContent:'center',
        backgroundColor: AppStyles.card_bg_color_1,
        borderRadius: AppStyles.card_border_radius,
        shadowColor: AppStyles.card_shadow_color_1,
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 1,
    },
    header:{
        color: AppStyles.content_heading_color_1,
        fontWeight: "500"
    },
    description:{
        color: AppStyles.content_text_color_1,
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
