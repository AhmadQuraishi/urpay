import {StyleSheet} from 'react-native';
import style from './style';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    mainContainer: {
        backgroundColor: AppStyles.bg_color_1,
        flex: 1
    },
    animationContainer: {
        width: '100%',
        height: 300,
        maxWidth: 400
    },
    bigText: {
        fontSize: Util.Functions.FontSize(15),
        color: AppStyles.font_light,
        fontWeight: "600",
        marginBottom: 10,
        textAlign: 'center',
        lineHeight: 23,
    },
    smallText: {
        fontSize: Util.Functions.FontSize(10),
        color: AppStyles.font_light,
        fontWeight: "400",
        marginTop: 20,
        marginBottom: 10,
        textAlign: 'center',
    },

    enableButt: {
        width: '100%',
        marginTop: 50
    }
})

export default style
