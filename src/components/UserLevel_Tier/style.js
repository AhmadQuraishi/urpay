import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";


const style = StyleSheet.create({
    mainContainer: {
        flexDirection: 'column',
        width: "100%",
        padding: 10,
        backgroundColor: AppStyles.card_bg_color_1,
        shadowColor: AppStyles.card_shadow_color_1,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 1,
        borderRadius: AppStyles.card_border_radius,
        marginTop: 20,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5
    },
    headerText: {
        marginLeft: 5,
        color: AppStyles.content_text_color_3
    },
    lightText: {
        fontSize: Util.Functions.FontSize(9),
        color: AppStyles.content_heading_color_3,
        marginBottom: 3
    }
})

export default style
