import {StyleSheet, Dimensions} from 'react-native';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";

const _deviceWidth = Dimensions.get('window').width;
const style = StyleSheet.create({
    mainContainer: {
        backgroundColor: AppStyles.bg_color_1,
    },
    containerStyle: {
        alignItems: 'center',
        paddingBottom:50
    },
    textContainer: {
        width: "70%",
        minWidth: 250
    },
    header: {
        fontSize: Util.Functions.FontSize(16),
        textAlign: 'center',
        fontWeight: "700",
        color: AppStyles.font_light,
        marginBottom: 50
    },
    paragraph: {
        fontSize: Util.Functions.FontSize(11),
        textAlign: 'center',
        fontWeight: "400",
        color: AppStyles.font_light,
        lineHeight: 20
    },
    butt: {
        marginTop: 30,
        width: _deviceWidth * 0.8,
    },
    buttSecondary: {
        marginTop: 10,
        backgroundColor: 'transparent',
        borderColor: AppStyles.button_primary,
        borderWidth: 1.5,
        width: _deviceWidth * 0.8,
    },
    buttSecondaryFont: {
        color: AppStyles.button_primary
    }
});
export default style;
