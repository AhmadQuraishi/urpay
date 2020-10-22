import {StyleSheet} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const style = StyleSheet.create({
    mainContainer: {
        padding: 30,
        flex: 1,
        backgroundColor: AppStyles.bg_color_1,
        flexDirection: 'column',
    },
    submitButt: {
        width: '100%',
        marginTop: 50,
    },
    haveAccountText: {
        marginTop: 20,
        textAlign: 'center',
        color: AppStyles.font_light,
        fontSize: Util.Functions.FontSize(10)
    },
    loginText: {
        color: AppStyles.font_colored,
        fontSize: Util.Functions.FontSize(11),
        fontWeight: "600"
    }
});

export default style
