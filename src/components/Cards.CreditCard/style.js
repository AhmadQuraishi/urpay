import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";


const leftMargin = 20;
const style = StyleSheet.create({
    cardContainer: {
        shadowColor: AppStyles.card_shadow_color_2,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.5,
        shadowRadius: 5,
    },
    mainContainer: {
        width: '100%',
        height: 160,
        borderRadius: 10,
    },

    SIMIcon: {
        position: 'absolute',
        top: 20,
        left: leftMargin
    },

    textContainer: {
        position: 'absolute',
        bottom: 20,
        marginLeft: leftMargin
    },
    cardNumber: {
        color: AppStyles.content_text_color_2,
        letterSpacing: 1,
        marginBottom:2
    },
    name: {
        color: AppStyles.content_heading_color_2,
    }
})

export default style
