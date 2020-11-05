import {StyleSheet} from 'react-native';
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
        color: AppStyles.content_heading_color_1,
        fontWeight: "600",
        marginBottom: 10,
        textAlign: 'center',
        lineHeight: 23,
    },
    smallText: {
        fontSize: Util.Functions.FontSize(10),
        color: AppStyles.content_text_color_1,
        fontWeight: "400",
        marginTop: 20,
        marginBottom: 10,
        textAlign: 'center',
    },

    enableButt: {
        width: '100%',
        marginBottom:10
    }
})

export default style
