import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


const style = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: AppStyles.body_bg_color_3,
    },
    textContainer: {
        marginTop: '10%',
        justifyContent: 'center',
        paddingLeft: '10%',
        paddingRight: '10%',
    },
    header: {
        color: AppStyles.content_heading_color_2,
        textAlign: 'center',
        fontWeight: "500",
        marginBottom: 20,
        letterSpacing: 0
    },
    message: {
        color: AppStyles.content_text_color_2,
        fontSize: Util.Functions.FontSize(10),
        textAlign: 'center',
        fontWeight: "400",
        letterSpacing: 0,
        lineHeight: 20,
        marginBottom: 20
    },
});

export default style
