import {StyleSheet, Dimensions} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    mainContainer: {
        justifyContent: 'flex-end',
        alignItems: 'center',
        borderRadius: 8,
        shadowColor: AppStyles.card_shadow_color_1,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 1
    },
    label: {
        fontSize: AppStyles.isYouth ? Util.Functions.FontSize(12) : Util.Functions.FontSize(9),
        fontWeight:AppStyles.isYouth?"600":"400",
        color: AppStyles.content_text_color_1,
        textAlign: 'center'
    }

})

export default style
