import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    mainContainer: {
        backgroundColor: AppStyles.body_bg_color_4,
        flex: 1
    },
    animationContainer: {
        width: '100%',
        height: 300,
        maxWidth: 400
    },
    bigText: {
        color: AppStyles.primary_color_2,
        marginBottom: 10,
        textAlign: 'center',
        lineHeight: 23,
    },
    smallText: {
        color: AppStyles.base_color_3,
        marginTop: 20,
        marginBottom: 10,
        textAlign: 'center',
    },

    enableButt: {
        width: '100%',
        marginBottom: 10
    }
})

export default style
